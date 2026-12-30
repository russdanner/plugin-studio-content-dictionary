
import { GraphNode } from './api';

export type Point = { x: number; y: number };
export interface LayoutEdge {
  id: string;
  source: string;
  target: string;
  sourceOffset?: number;
}
export interface RouteRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface RoutedEdge {
  outX: number;
  tail: Point[];
}
export interface RouteInfo {
  paths: Record<string, RoutedEdge>;
}
export interface RoutingPlan {
  columnOf: Record<string, number>;
  gutters: string[][];
  transit: string[];
}

/** Plan one vertical lane for each source type in the gutters where its edges turn. */
export function planRouting(columns: string[][], edges: LayoutEdge[]): RoutingPlan {
  const columnOf: Record<string, number> = {};
  columns.forEach((c, i) => c.forEach((id) => (columnOf[id] = i)));
  const sets = Array.from({ length: columns.length + 1 }, () => new Set<string>());
  const transit = new Set<string>();
  edges.forEach((e) => {
    const a = columnOf[e.source];
    const b = columnOf[e.target];
    if (a === undefined || b === undefined) return;
    sets[a + 1].add(e.source);
    sets[b].add(e.source);
    if (b !== a + 1) transit.add(e.source);
  });
  return { columnOf, gutters: sets.map((s) => Array.from(s)), transit: Array.from(transit) };
}

/** Crossing-reduction sweeps followed by local swaps and moves within each group. */
export function optimizeColumns(
  initial: string[][],
  groups: number[],
  heights: Record<string, number>,
  nodes: GraphNode[],
  edges: LayoutEdge[],
  capacity: number,
  gapY: number,
  nodeWidth: number,
  gapX: number
): string[][] {
  const cols = initial.map((c) => c.slice());
  if (!edges.length) return cols;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const col = new Map<string, number>();
  const yy = new Map<string, number>();
  cols.forEach((c, i) => c.forEach((id) => col.set(id, i)));

  const unique = new Map<string, LayoutEdge>();
  edges.forEach((e) => {
    if (e.source !== e.target && col.has(e.source) && col.has(e.target)) unique.set(e.source + '\u0000' + e.target, e);
  });
  const es = Array.from(unique.values());
  const incident = new Map<string, number[]>();
  es.forEach((e, i) => {
    [e.source, e.target].forEach((id) => {
      if (!incident.has(id)) incident.set(id, []);
      incident.get(id)!.push(i);
    });
  });

  const size = (id: string) => heights[id] ?? 96;
  const compareSize = (a: string, b: string) => {
    const dh = size(b) - size(a);
    if (dh) return dh;
    const na = byId.get(a)!;
    const nb = byId.get(b)!;
    const df = (nb?.fieldCount ?? nb?.memberCount ?? 0) - (na?.fieldCount ?? na?.memberCount ?? 0);
    return df || (na?.label || na?.ref || a).localeCompare(nb?.label || nb?.ref || b);
  };
  const columnHeight = (c: string[]) => c.reduce((sum, id) => sum + size(id), 0) + Math.max(0, c.length - 1) * gapY;

  const refresh = () => {
    cols.forEach((c, i) => {
      let y = 0;
      c.forEach((id) => {
        col.set(id, i);
        yy.set(id, y + size(id) / 2);
        y += size(id) + gapY;
      });
    });
  };
  refresh();

  const orient = (a: Point, b: Point, c: Point) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const line = (e: LayoutEdge): [Point, Point] => [
    { x: col.get(e.source)! * (nodeWidth + gapX) + nodeWidth, y: yy.get(e.source)! },
    { x: col.get(e.target)! * (nodeWidth + gapX), y: yy.get(e.target)! }
  ];
  const crosses = (a: [Point, Point], b: [Point, Point]) => {
    const o1 = orient(a[0], a[1], b[0]);
    const o2 = orient(a[0], a[1], b[1]);
    const o3 = orient(b[0], b[1], a[0]);
    const o4 = orient(b[0], b[1], a[1]);
    return o1 * o2 < 0 && o3 * o4 < 0;
  };

  // Score only edges affected by a candidate change, plus exchanges across columns.
  const score = (affected: number[]): number[] => {
    const lines = es.map(line);
    const selected = new Set(affected);
    let crossings = 0;
    let distance = 0;
    let sizePenalty = 0;
    affected.forEach((i) => {
      const e = es[i];
      distance += Math.abs(col.get(e.source)! - col.get(e.target)!);
      for (let j = 0; j < es.length; j++) {
        if (i === j || es[j].source === e.source) continue;
        if (selected.has(j) && j < i) continue;
        if (crosses(lines[i], lines[j])) crossings++;
      }
    });
    cols.forEach((left, i) => {
      cols.forEach((right, j) => {
        if (j <= i || groups[i] !== groups[j]) return;
        left.forEach((a) => right.forEach((b) => {
          if (compareSize(a, b) > 0) sizePenalty++;
        }));
      });
    });
    return [crossings, distance, sizePenalty];
  };
  const better = (a: number[], b: number[]) => {
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return a[i] < b[i];
    }
    return false;
  };
  const affectedBy = (ids: string[]) => {
    const out = new Set<number>();
    ids.forEach((id) => (incident.get(id) ?? []).forEach((i) => out.add(i)));
    return Array.from(out);
  };
  const full = () => es.map((_, i) => i);

  const neighbors = (id: string, direction: number): string[] => {
    const out: string[] = [];
    (incident.get(id) ?? []).forEach((i) => {
      const e = es[i];
      const other = e.source === id ? e.target : e.source;
      const c = col.get(id)!;
      const o = col.get(other)!;
      if (direction === 0 || (direction > 0 ? o < c : o > c)) out.push(other);
      else if (o === c) out.push(other);
    });
    return out;
  };

  for (let sweep = 0; sweep < 4; sweep++) {
    const direction = sweep % 2 === 0 ? 1 : -1;
    const order = cols.map((_, i) => i);
    if (direction < 0) order.reverse();
    order.forEach((ci) => {
      refresh();
      const c = cols[ci];
      const values = new Map<string, number>();
      const desired = new Map<string, number>();
      c.forEach((id) => {
        const ns = neighbors(id, sweep < 2 ? direction : 0);
        if (!ns.length) {
          values.set(id, yy.get(id)!);
          return;
        }
        const ys = ns.map((n) => yy.get(n)!).sort((a, b) => a - b);
        const mid = Math.floor(ys.length / 2);
        const median = ys.length % 2 ? ys[mid] : (ys[mid - 1] + ys[mid]) / 2;
        const bary = ys.reduce((a, b) => a + b, 0) / ys.length;
        values.set(id, (median + bary) / 2);
        desired.set(id, ns.reduce((sum, n) => sum + col.get(n)!, 0) / ns.length);
      });
      const before = full();
      const previousScore = score(before);
      const previous = c.slice();
      c.sort((a, b) => {
        const d = values.get(a)! - values.get(b)!;
        return Math.abs(d) > 0.001 ? d : compareSize(a, b);
      });
      refresh();
      const nextScore = score(before);
      // Keep distance as an additional ordering signal, but never retain more crossings.
      if (nextScore[0] > previousScore[0]) {
        cols[ci] = previous;
        refresh();
      }
    });

    // Try assigning a type to the sub-column nearest the average column of its neighbors.
    const ids = Array.from(col.keys());
    ids.forEach((id) => {
      const ns = neighbors(id, 0);
      if (!ns.length) return;
      const from = col.get(id)!;
      const avg = ns.reduce((sum, n) => sum + col.get(n)!, 0) / ns.length;
      let to = from;
      cols.forEach((_, j) => {
        if (groups[j] === groups[from] && Math.abs(j - avg) < Math.abs(to - avg)) to = j;
      });
      if (to === from || cols[from].length <= 1) return;
      if (columnHeight(cols[to]) + size(id) + (cols[to].length ? gapY : 0) > capacity) return;
      const affected = affectedBy([id]);
      const before = score(affected);
      const oldFrom = cols[from].slice();
      const oldTo = cols[to].slice();
      cols[from] = cols[from].filter((x) => x !== id);
      const ys = ns.map((n) => yy.get(n)!);
      const y = ys.reduce((a, b) => a + b, 0) / ys.length;
      let at = cols[to].findIndex((x) => yy.get(x)! > y);
      if (at < 0) at = cols[to].length;
      cols[to].splice(at, 0, id);
      refresh();
      if (!better(score(affected), before)) {
        cols[from] = oldFrom;
        cols[to] = oldTo;
        refresh();
      }
    });
  }

  let budget = 4500;
  for (let pass = 0; pass < 3 && budget > 0; pass++) {
    let changed = false;
    for (let a = 0; a < cols.length && budget > 0; a++) {
      for (let b = a; b < cols.length && budget > 0; b++) {
        if (groups[a] !== groups[b]) continue;
        for (let i = 0; i < cols[a].length && budget > 0; i++) {
          for (let j = a === b ? i + 1 : 0; j < cols[b].length && budget > 0; j++) {
            const x = cols[a][i];
            const y = cols[b][j];
            if (a !== b) {
              const delta = size(y) - size(x);
              if (columnHeight(cols[a]) + delta > capacity || columnHeight(cols[b]) - delta > capacity) continue;
            }
            const affected = affectedBy([x, y]);
            if (!affected.length) {
              // Unconnected types: use size only to place larger types in the leftmost sub-column.
              if (a !== b && compareSize(x, y) > 0) {
                cols[a][i] = y;
                cols[b][j] = x;
                refresh();
                changed = true;
              }
              continue;
            }
            budget--;
            const before = score(affected);
            cols[a][i] = y;
            cols[b][j] = x;
            refresh();
            if (better(score(affected), before)) changed = true;
            else {
              cols[a][i] = x;
              cols[b][j] = y;
              refresh();
            }
          }
        }
      }
    }
    if (!changed) break;
  }
  return cols;
}

export const TRACK_GAP = 12;

export function assignLanes(
  plan: RoutingPlan,
  gutterBounds: { left: number; right: number }[],
  orderY: Record<string, number>
): Map<string, number> {
  const lanes = new Map<string, number>();
  plan.gutters.forEach((sources, g) => {
    const sorted = sources.slice().sort((a, b) => (orderY[a] ?? 0) - (orderY[b] ?? 0) || a.localeCompare(b));
    const { left, right } = gutterBounds[g];
    sorted.forEach((source, i) => {
      lanes.set(g + '\u0000' + source, left + ((right - left) * (i + 1)) / (sorted.length + 1));
    });
  });
  return lanes;
}

/**
 * Orthogonal routes. Each source owns its vertical lanes and its horizontal transit track.
 * Incoming ends are separated on the left side of each target.
 */
export function computeRoutes(
  rects: RouteRect[],
  edges: LayoutEdge[],
  plan: RoutingPlan,
  lanes: Map<string, number>,
  trackTop: number
): RouteInfo {
  const byId = new Map(rects.map((r) => [r.id, r]));
  const paths: RouteInfo['paths'] = {};
  type H = { y: number; a: number; b: number; source: string; kind: 'source' | 'target' | 'transit' };
  const used: H[] = [];
  const valid = edges.filter((e) => byId.has(e.source) && byId.has(e.target));

  const lane = (g: number, source: string) => lanes.get(g + '\u0000' + source)!;
  const sourceY = (e: LayoutEdge) => {
    const s = byId.get(e.source)!;
    return s.y + (e.sourceOffset ?? s.h / 2);
  };

  valid.forEach((e) => {
    const s = byId.get(e.source)!;
    const out = lane(plan.columnOf[e.source] + 1, e.source);
    used.push({ y: sourceY(e), a: s.x + s.w, b: out, source: e.source, kind: 'source' });
  });

  const tracks = new Map<string, number>();
  const transitBySource = new Map<string, LayoutEdge[]>();
  valid.forEach((e) => {
    if (plan.columnOf[e.target] !== plan.columnOf[e.source] + 1) {
      if (!transitBySource.has(e.source)) transitBySource.set(e.source, []);
      transitBySource.get(e.source)!.push(e);
    }
  });

  const crossedColumns = (e: LayoutEdge): Set<number> => {
    const a = plan.columnOf[e.source];
    const b = plan.columnOf[e.target];
    const out = new Set<number>();
    if (b > a + 1) {
      for (let c = a + 1; c < b; c++) out.add(c);
    } else {
      for (let c = b; c <= a; c++) out.add(c);
    }
    return out;
  };
  const bottom = rects.reduce((max, r) => Math.max(max, r.y + r.h), trackTop);
  let fallback = bottom + 18;

  const horizontalConflict = (y: number, a: number, b: number, source: string, separation: number) =>
    used.some((h) => h.source !== source && Math.abs(h.y - y) < separation &&
      Math.min(Math.max(a, b), h.b) - Math.max(Math.min(a, b), h.a) > -1);

  const chooseTrack = (source: string, list: LayoutEdge[]): { y: number; cost: number } | null => {
    const crossed = new Set<number>();
    list.forEach((e) => crossedColumns(e).forEach((c) => crossed.add(c)));
    const obstacles = rects.filter((r) => crossed.has(plan.columnOf[r.id]));
    const candidates = new Set<number>();
    list.forEach((e) => {
      const t = byId.get(e.target)!;
      candidates.add(sourceY(e));
      candidates.add(t.y + t.h / 2);
    });
    obstacles.forEach((r) => {
      candidates.add(r.y - 8);
      candidates.add(r.y - 14);
      candidates.add(r.y - 20);
      candidates.add(r.y - 27);
      candidates.add(r.y + r.h + 12);
    });
    let best: { y: number; cost: number } | null = null;
    Array.from(candidates).forEach((y) => {
      if (y < trackTop - 20) return;
      if (obstacles.some((r) => y > r.y - 6 && y < r.y + r.h + 10)) return;
      let cost = 0;
      for (const e of list) {
        const a = plan.columnOf[e.source];
        const b = plan.columnOf[e.target];
        if (horizontalConflict(y, lane(a + 1, source), lane(b, source), source, 5)) return;
        const t = byId.get(e.target)!;
        cost += Math.abs(y - sourceY(e)) + Math.abs(y - (t.y + t.h / 2));
      }
      if (!best || cost < best.cost) best = { y, cost };
    });
    return best;
  };

  transitBySource.forEach((list, source) => {
    const common = chooseTrack(source, list);
    const individual = list.map((e) => chooseTrack(source, [e]));
    const individualCost = individual.reduce((sum, c) => sum + (c ? c.cost : 100000), 0);
    const useCommon = common && common.cost <= individualCost * 1.35 + 160;
    list.forEach((e, i) => {
      let chosen = useCommon ? common!.y : individual[i]?.y;
      if (chosen === undefined) {
        chosen = fallback;
        fallback += TRACK_GAP;
      }
      // Individual choices for the same source can overlap the ranges differently;
      // reserve each one and verify against previously reserved segments.
      const a = plan.columnOf[e.source];
      const b = plan.columnOf[e.target];
      const out = lane(a + 1, source);
      const inn = lane(b, source);
      tracks.set(e.id, chosen);
      used.push({ y: chosen, a: Math.min(out, inn), b: Math.max(out, inn), source, kind: 'transit' });
    });
  });

  const incoming = new Map<string, string[]>();
  valid.forEach((e) => {
    if (!incoming.has(e.target)) incoming.set(e.target, []);
    const list = incoming.get(e.target)!;
    if (list.indexOf(e.source) < 0) list.push(e.source);
  });

  const ports = new Map<string, number>();
  const conflicts = (y: number, a: number, b: number, source: string) =>
    used.some((h) => h.source !== source && Math.abs(h.y - y) < 2 && Math.min(Math.max(a, b), h.b) - Math.max(Math.min(a, b), h.a) > 0.5);

  incoming.forEach((sources, target) => {
    const t = byId.get(target)!;
    sources.sort((a, b) => byId.get(a)!.y - byId.get(b)!.y || a.localeCompare(b));
    sources.forEach((source, i) => {
      const inn = lane(plan.columnOf[target], source);
      const preferred = t.y + (t.h * (i + 1)) / (sources.length + 1);
      const candidates = [preferred];
      for (let y = t.y + 10; y <= t.y + t.h - 10; y += 3) candidates.push(y);
      candidates.sort((a, b) => Math.abs(a - preferred) - Math.abs(b - preferred));
      let chosen = candidates.find((y) => !conflicts(y, inn, t.x, source));
      if (chosen === undefined) chosen = preferred;
      ports.set(target + '\u0000' + source, chosen);
      used.push({ y: chosen, a: inn, b: t.x, source, kind: 'target' });
    });
  });

  valid.forEach((e) => {
    const a = plan.columnOf[e.source];
    const b = plan.columnOf[e.target];
    const t = byId.get(e.target)!;
    const out = lane(a + 1, e.source);
    const inn = lane(b, e.source);
    const ty = ports.get(e.target + '\u0000' + e.source)!;
    const tail: Point[] = [];
    if (b !== a + 1) {
      const track = tracks.get(e.id)!;
      tail.push({ x: out, y: track }, { x: inn, y: track });
    }
    tail.push({ x: inn, y: ty }, { x: t.x, y: ty });
    paths[e.id] = { outX: out, tail };
  });
  return { paths };
}
