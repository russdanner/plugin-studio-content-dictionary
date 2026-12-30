/*
 * Content Model Manager - diagram mode.
 * Built the same way as the workflow plugin's flow editor: @xyflow/react 12, ReactFlowProvider, custom node
 * components drawn with MUI theme values, Background dots, and react-flow.css loaded by useReactFlowStyles.
 * Each type/fragment node lists its fields in section order (with fragment groups, indented repeat children,
 * per-field source handles for node-selector/embedded links, and dynamic height auto-layout).
 */

import * as React from 'react';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Background,
  useEdgesState,
  useNodesState,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useNodesInitialized,
  BaseEdge,
  type Edge,
  type EdgeProps,
  type EdgeTypes,
  type Node,
  type NodeProps,
  type NodeTypes
} from '@xyflow/react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import { FieldDef, FragmentDef, GraphEdge, GraphNode, Member, ModelList } from './api';
import { getControlSpec } from './controls';
import { ErrorBoundary } from './common';
import { FieldEditorDialog } from './FieldsView';
import { assignLanes, computeRoutes, optimizeColumns, planRouting } from './diagramRouting';
import type { LayoutEdge, RouteInfo, RouteRect } from './diagramRouting';
import { useReactFlowStyles } from './useReactFlowStyles';

export const NODE_WIDTH = 304;
export const NODE_MIN_HEIGHT = 96;
const HEADER_HEIGHT = 86;
const SECTION_HEADER_HEIGHT = 24;
const ROW_HEIGHT = 28;
const BODY_PADDING = 14;
const GAP_X = 140;
const GAP_Y = 36;

type DiagramRow =
  | {
      kind: 'field';
      key: string;
      handleId: string;
      fieldId: string;
      label: string;
      controlId: string;
      controlLabel: string;
      isOverridden?: boolean;
      indent: number;
      isReference: boolean;
      allowedTypes: string[];
      itemMode?: string;
    }
  | {
      kind: 'fragment-header';
      key: string;
      handleId: string;
      fragmentId: string;
      label: string;
      indent: number;
    };

interface DiagramSection {
  title?: string;
  rows: DiagramRow[];
}

interface ModelNodeData extends Record<string, unknown> {
  node: GraphNode;
  sections: DiagramSection[];
  onOpenHeader(node: GraphNode): void;
  onOpenField(fieldId: string): void;
  onOpenFragment(fragmentId: string): void;
  showFields: boolean;
  color?: string;
}

function expandMembers(
  members: Member[],
  fieldsById: Map<string, FieldDef>,
  fragmentsById: Map<string, FragmentDef>,
  indent: number,
  prefix: string,
  seenFragments: Set<string>,
  seenRepeats: Set<string>
): DiagramRow[] {
  const rows: DiagramRow[] = [];
  members.forEach((m, idx) => {
    const key = prefix + '-' + idx + '-' + m.kind + '-' + m.ref;
    if (m.kind === 'fragment') {
      const fr = fragmentsById.get(m.ref);
      rows.push({
        kind: 'fragment-header',
        key,
        handleId: 'frag:' + m.ref + ':' + idx,
        fragmentId: m.ref,
        label: fr?.label || m.ref,
        indent
      });
      if (fr && !seenFragments.has(fr.id)) {
        const nextSeen = new Set(seenFragments);
        nextSeen.add(fr.id);
        rows.push(...expandMembers(fr.members ?? [], fieldsById, fragmentsById, indent + 1, key, nextSeen, seenRepeats));
      }
    } else {
      const f = fieldsById.get(m.ref);
      const controlId = m.control || f?.control || 'input';
      const isOverridden = !!(m.control && f && m.control !== f.control);
      const isRef = controlId === 'node-selector';
      rows.push({
        kind: 'field',
        key,
        handleId: 'field:' + m.ref + ':' + idx,
        fieldId: m.ref,
        label: f?.label || m.ref,
        controlId,
        controlLabel: getControlSpec(controlId).label,
        isOverridden,
        indent,
        isReference: isRef,
        allowedTypes: f?.allowedTypes ?? [],
        itemMode: f?.itemMode
      });
      if (f && f.control === 'repeat' && !seenRepeats.has(f.id)) {
        const nextRep = new Set(seenRepeats);
        nextRep.add(f.id);
        rows.push(...expandMembers(f.members ?? [], fieldsById, fragmentsById, indent + 1, key, seenFragments, nextRep));
      }
    }
  });
  return rows;
}

function buildSectionsForNode(
  n: GraphNode,
  model: ModelList,
  fieldsById: Map<string, FieldDef>,
  fragmentsById: Map<string, FragmentDef>
): DiagramSection[] {
  if (n.kind === 'type') {
    const t = (model.types ?? []).find((x) => x.id === n.ref);
    if (!t) return [];
    return (t.sections ?? []).map((sec, sIdx) => ({
      title: sec.title || 'Section ' + (sIdx + 1),
      rows: expandMembers(sec.members ?? [], fieldsById, fragmentsById, 0, 's' + sIdx, new Set(), new Set())
    }));
  }
  if (n.kind === 'fragment') {
    const fr = fragmentsById.get(n.ref);
    if (!fr) return [];
    return [
      {
        rows: expandMembers(fr.members ?? [], fieldsById, fragmentsById, 0, 'fr', new Set([fr.id]), new Set())
      }
    ];
  }
  return [];
}

function estimateNodeHeight(sections: DiagramSection[]): number {
  let rowCount = 0;
  let secHeaders = 0;
  for (const s of sections) {
    if (s.title) secHeaders += 1;
    rowCount += s.rows.length;
  }
  if (rowCount === 0 && secHeaders === 0) return NODE_MIN_HEIGHT;
  return HEADER_HEIGHT + secHeaders * SECTION_HEADER_HEIGHT + rowCount * ROW_HEIGHT + BODY_PADDING;
}

const ModelNode = ({ data, selected }: NodeProps) => {
  const theme = useTheme();
  const d = data as ModelNodeData;
  const n = d.node;
  const sections = d.showFields === false ? [] : d.sections ?? [];
  const accent = d.color ??
    (n.kind === 'fragment'
      ? theme.palette.secondary.main
      : n.kind === 'external'
        ? theme.palette.grey[500]
        : n.objectType === 'component'
          ? theme.palette.info.main
          : theme.palette.primary.main);

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={false}
        style={{ width: 8, height: 8, left: -4, right: 'auto', background: accent, border: '2px solid ' + theme.palette.background.paper }}
      />
      <div
        className="contentmodel-node"
        style={{
          width: NODE_WIDTH,
          minHeight: NODE_MIN_HEIGHT,
          boxSizing: 'border-box',
          borderRadius: 12,
          border: '2px ' + (n.kind === 'fragment' ? 'dashed' : 'solid') + ' ' + (selected ? theme.palette.primary.main : theme.palette.divider),
          borderTop: '6px solid ' + (n.hasErrors ? theme.palette.error.main : accent),
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          boxShadow: theme.shadows[2],
          overflow: 'visible'
        }}
      >
        <div
          className="contentmodel-node-header"
          onClick={(e) => {
            e.stopPropagation();
            d.onOpenHeader(n);
          }}
          style={{
            padding: '10px 14px 8px',
            cursor: n.kind === 'external' ? 'default' : 'pointer',
            borderBottom: sections.length > 0 ? '1px solid ' + theme.palette.divider : undefined
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            {n.label}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap component="div">
            {n.ref}
          </Typography>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            <Chip size="small" label={n.kind === 'type' ? n.objectType ?? 'type' : n.kind} />
            {n.kind === 'type' && <Chip size="small" variant="outlined" label={(n.fieldCount ?? 0) + ' fields'} />}
            {n.kind === 'fragment' && <Chip size="small" variant="outlined" label={(n.memberCount ?? 0) + ' members'} />}
            {n.hasErrors && <Chip size="small" color="error" label="errors" />}
          </div>
        </div>

        {sections.length > 0 && (
          <div style={{ padding: '6px 0 8px' }}>
            {sections.map((sec, sIdx) => (
              <div key={sIdx} style={{ marginTop: sIdx > 0 ? 4 : 0 }}>
                {sec.title && (
                  <div
                    style={{
                      padding: '3px 14px 2px',
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: theme.palette.text.secondary,
                      background: theme.palette.action.hover
                    }}
                  >
                    {sec.title}
                  </div>
                )}
                {sec.rows.map((row) => {
                  const padLeft = 14 + row.indent * 14;
                  if (row.kind === 'fragment-header') {
                    return (
                      <div
                        key={row.key}
                        onClick={(e) => {
                          e.stopPropagation();
                          d.onOpenFragment(row.fragmentId);
                        }}
                        style={{
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '3px 14px 3px ' + padLeft + 'px',
                          cursor: 'pointer',
                          borderLeft: '3px dashed ' + theme.palette.secondary.main,
                          background: theme.palette.action.selected
                        }}
                      >
                        <Typography variant="caption" fontWeight={600} color="secondary" noWrap>
                          Fragment: {row.label}
                        </Typography>
                        <Handle
                          type="source"
                          position={Position.Right}
                          id={row.handleId}
                          isConnectable={false}
                          style={{
                            width: 8,
                            height: 8,
                            left: 'auto',
                            right: -7,
                            background: theme.palette.secondary.main,
                            border: '2px solid ' + theme.palette.background.paper
                          }}
                        />
                      </div>
                    );
                  }

                  return (
                    <div
                      key={row.key}
                      className="contentmodel-field-row"
                      data-field-id={row.fieldId}
                      onClick={(e) => {
                        e.stopPropagation();
                        d.onOpenField(row.fieldId);
                      }}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        minHeight: ROW_HEIGHT,
                        padding: '2px 14px 2px ' + padLeft + 'px',
                        cursor: 'pointer',
                        borderBottom: '1px solid ' + theme.palette.divider,
                        borderLeft: row.indent > 0 ? '2px solid ' + theme.palette.divider : undefined
                      }}
                    >
                      <Typography variant="body2" noWrap sx={{ fontSize: '0.8rem', fontWeight: row.controlId === 'repeat' ? 600 : 400 }}>
                        {row.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: '0.7rem', flexShrink: 0 }}>
                        {row.controlLabel}{row.isOverridden ? " · override" : ""}
                      </Typography>
                      {row.isReference && (
                        <Handle
                          type="source"
                          position={Position.Right}
                          id={row.handleId}
                          isConnectable={false}
                          style={{
                            width: 9,
                            height: 9,
                            left: 'auto',
                            right: -7,
                            background: theme.palette.primary.main,
                            border: '2px solid ' + theme.palette.background.paper
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="node-out"
        isConnectable={false}
        style={
          d.showFields === false
            ? { width: 8, height: 8, left: 'auto', right: -4, background: accent, border: '2px solid ' + theme.palette.background.paper }
            : { opacity: 0 }
        }
      />
    </>
  );
};


const COLUMN_GAP = 120;
const SUBCOLUMN_GAP = 96;
const HEADER_SPACE = 56;
const GROUP_PAD = 16;
export const READABLE_MIN_ZOOM = 0.6;
/** Shared column height limit: two visible canvas heights, allowing one full vertical scroll at zoom 1. */
export const WRAP_FACTOR = 2;
const SHOW_FIELDS_KEY = 'contentmodel.diagram.showFields';

function columnOf(n: GraphNode): { key: string; label: string; order: number } {
  if (n.kind === 'fragment') return { key: 'fragments', label: 'Fragments', order: 3 };
  const ref = n.ref || '';
  if (ref === '/taxonomy' || ref.startsWith('/taxonomy/') || n.objectType === 'taxonomy') return { key: 'taxonomy', label: 'Taxonomy', order: 2 };
  if (n.objectType === 'page' || ref.startsWith('/page/')) return { key: 'pages', label: 'Pages', order: 0 };
  if (n.objectType === 'component' || ref.startsWith('/component/')) return { key: 'components', label: 'Components', order: 1 };
  const ot = n.objectType || 'other';
  return { key: 'other:' + ot, label: ot.charAt(0).toUpperCase() + ot.slice(1), order: 4 };
}

function nodeSize(n: GraphNode, heightsById: Record<string, number>): number {
  return heightsById[n.id] ?? NODE_MIN_HEIGHT;
}

/**
 * Split nodes (already sorted largest first) into k contiguous runs, keeping that order, so the tallest
 * run is as short as possible. Contiguous runs keep the biggest nodes in the leftmost sub-column.
 */
function splitBalanced(ids: string[], heightsById: Record<string, number>, k: number): string[][] {
  const n = ids.length;
  if (k <= 1 || n <= 1) return [ids];
  k = Math.min(k, n);
  const h = ids.map((id) => (heightsById[id] ?? NODE_MIN_HEIGHT) + GAP_Y);
  const prefix = [0];
  h.forEach((v) => prefix.push(prefix[prefix.length - 1] + v));
  const sum = (a: number, b: number) => prefix[b] - prefix[a];
  const dp: number[][] = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
  const cut: number[][] = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= n; i++) dp[1][i] = sum(0, i);
  for (let j = 2; j <= k; j++) {
    for (let i = j; i <= n; i++) {
      for (let m = j - 1; m < i; m++) {
        const v = Math.max(dp[j - 1][m], sum(m, i));
        if (v < dp[j][i]) {
          dp[j][i] = v;
          cut[j][i] = m;
        }
      }
    }
  }
  const runs: string[][] = [];
  let i = n;
  for (let j = k; j >= 1; j--) {
    const m = j === 1 ? 0 : cut[j][i];
    runs.unshift(ids.slice(m, i));
    i = m;
  }
  return runs;
}

export interface GroupBand {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  index: number;
}

/**
 * Groups by object type, left to right: Pages, Components, Taxonomy, then other object types, then fragments.
 * Groups wrap into sub-columns at the shared column height. Within each group, ordering minimizes crossings;
 * size breaks ties. Gutters widen as needed to give each source type its own lane.
 */
export function columnLayout(
  nodes: GraphNode[],
  heightsById: Record<string, number> = {},
  viewportHeight = 800,
  edges: LayoutEdge[] = []
): {
  pos: Record<string, { x: number; y: number }>;
  headers: { id: string; label: string; x: number; width: number; count: number }[];
  bands: GroupBand[];
  width: number;
  route: RouteInfo;
} {
  // Left-to-right dependency layering: assign each node to the longest-path layer from roots
  // so every non-cyclic edge runs left to right into a later column, adding columns as needed.
  const idSet = new Set(nodes.map((n) => n.id));
  const incoming = new Map<string, Set<string>>();
  const outgoing = new Map<string, Set<string>>();
  nodes.forEach((n) => {
    incoming.set(n.id, new Set());
    outgoing.set(n.id, new Set());
  });
  edges.forEach((e) => {
    if (e.source !== e.target && idSet.has(e.source) && idSet.has(e.target)) {
      outgoing.get(e.source)!.add(e.target);
      incoming.get(e.target)!.add(e.source);
    }
  });

  const layerOf = new Map<string, number>();
  const visiting = new Set<string>();
  const computeLayer = (id: string): number => {
    if (layerOf.has(id)) return layerOf.get(id)!;
    if (visiting.has(id)) return 0; // cycle guard
    visiting.add(id);
    let maxParent = -1;
    incoming.get(id)?.forEach((src) => {
      maxParent = Math.max(maxParent, computeLayer(src));
    });
    visiting.delete(id);
    const l = maxParent + 1;
    layerOf.set(id, l);
    return l;
  };
  nodes.forEach((n) => computeLayer(n.id));

  // Separate Pages (and roots) cleanly: if a non-page node has no incoming AND no outgoing edges,
  // place it in a trailing "Standalone" layer so connected hierarchies stay crisp on the left.
  const maxConnectedLayer = nodes.reduce((max, n) => {
    const connected = (incoming.get(n.id)?.size ?? 0) > 0 || (outgoing.get(n.id)?.size ?? 0) > 0;
    return connected ? Math.max(max, layerOf.get(n.id) ?? 0) : max;
  }, 0);

  const cols = new Map<string, { label: string; order: number; nodes: GraphNode[] }>();
  nodes.forEach((n) => {
    const connected = (incoming.get(n.id)?.size ?? 0) > 0 || (outgoing.get(n.id)?.size ?? 0) > 0;
    const isPage = n.kind === 'type' && (n.objectType === 'page' || n.ref.startsWith('/page/'));
    let order: number;
    let key: string;
    let label: string;
    if (!connected && !isPage) {
      order = maxConnectedLayer + 1;
      key = 'standalone';
      label = 'Standalone Types';
    } else {
      order = layerOf.get(n.id) ?? 0;
      key = 'layer-' + order;
      label = '';
    }
    if (!cols.has(key)) cols.set(key, { label, order, nodes: [] });
    cols.get(key)!.nodes.push(n);
  });

  // Name each layer by the kinds of types it holds (Pages, Components, Taxonomy), never by depth.
  cols.forEach((col, key) => {
    if (key === 'standalone') return;
    const kinds = Array.from(new Map(col.nodes.map((n) => {
      const c = columnOf(n);
      return [c.key, c] as [string, { key: string; label: string; order: number }];
    })).values()).sort((a, b) => a.order - b.order);
    col.label = kinds.map((k) => k.label).join(' & ') || 'Types';
  });
  const ordered = Array.from(cols.entries()).sort((a, b) => a[1].order - b[1].order || a[1].label.localeCompare(b[1].label));
  const tallestNode = nodes.reduce((max, n) => Math.max(max, nodeSize(n, heightsById)), 0);
  const limit = Math.max(tallestNode, viewportHeight * WRAP_FACTOR);
  let columns: string[][] = [];
  const groupIndex: number[] = [];
  ordered.forEach(([, col], gi) => {
    const sorted = col.nodes.slice().sort((a, b) => {
      // Pages first within Roots, then biggest first
      const pa = a.kind === 'type' && (a.objectType === 'page' || a.ref.startsWith('/page/')) ? 0 : 1;
      const pb = b.kind === 'type' && (b.objectType === 'page' || b.ref.startsWith('/page/')) ? 0 : 1;
      if (pa !== pb) return pa - pb;
      const dh = nodeSize(b, heightsById) - nodeSize(a, heightsById);
      if (dh) return dh;
      const df = (b.fieldCount ?? b.memberCount ?? 0) - (a.fieldCount ?? a.memberCount ?? 0);
      if (df) return df;
      return (a.label || a.ref).localeCompare(b.label || b.ref);
    });
    const ids = sorted.map((n) => n.id);
    const stacked = ids.reduce((acc, id) => acc + (heightsById[id] ?? NODE_MIN_HEIGHT) + GAP_Y, 0) - GAP_Y + HEADER_SPACE;
    const k = stacked > limit && ids.length > 4 ? Math.min(ids.length, Math.ceil(stacked / limit)) : 1;
    splitBalanced(ids, heightsById, k).forEach((run) => {
      columns.push(run);
      groupIndex.push(gi);
    });
  });

  const initialHeight = columns.reduce((max, c) => Math.max(max,
    c.reduce((sum, id) => sum + (heightsById[id] ?? NODE_MIN_HEIGHT), 0) + Math.max(0, c.length - 1) * GAP_Y), 0);
  const capacity = Math.max(limit - HEADER_SPACE, initialHeight);
  columns = optimizeColumns(columns, groupIndex, heightsById, nodes, edges, capacity, GAP_Y, NODE_WIDTH, SUBCOLUMN_GAP);

  const plan = planRouting(columns, edges);
  const gutterWidth = plan.gutters.map((sources, g) => {
    const minimum = g === 0 || g === columns.length
      ? 32
      : groupIndex[g - 1] === groupIndex[g] ? SUBCOLUMN_GAP : COLUMN_GAP;
    return sources.length ? Math.max(minimum, (sources.length + 1) * 12) : minimum;
  });

  const pos: Record<string, { x: number; y: number }> = {};
  const headers: { id: string; label: string; x: number; width: number; count: number }[] = [];
  const bands: GroupBand[] = [];
  const columnBounds: { x: number; width: number }[] = [];
  const trackTop = HEADER_SPACE;
  const nodeTop = HEADER_SPACE;
  let x = gutterWidth[0];
  columns.forEach((c, ci) => {
    columnBounds.push({ x, width: NODE_WIDTH });
    let y = nodeTop;
    c.forEach((id) => {
      pos[id] = { x, y };
      y += (heightsById[id] ?? NODE_MIN_HEIGHT) + GAP_Y;
    });
    x += NODE_WIDTH + gutterWidth[ci + 1];
  });

  ordered.forEach(([key, col], gi) => {
    const indices = columns.map((_, i) => i).filter((i) => groupIndex[i] === gi);
    if (!indices.length) return;
    const first = columnBounds[indices[0]];
    const last = columnBounds[indices[indices.length - 1]];
    const width = last.x + NODE_WIDTH - first.x;
    let tallest = nodeTop;
    indices.forEach((i) => columns[i].forEach((id) => {
      tallest = Math.max(tallest, pos[id].y + (heightsById[id] ?? NODE_MIN_HEIGHT));
    }));
    headers.push({ id: 'col:' + key, label: col.label, x: first.x, width, count: col.nodes.length });
    bands.push({
      id: 'band:' + key,
      x: first.x - GROUP_PAD,
      y: -GROUP_PAD,
      width: width + GROUP_PAD * 2,
      height: tallest + GROUP_PAD * 2,
      index: gi
    });
  });

  // Neighbouring columns with the same name share one header.
  for (let i = headers.length - 1; i > 0; i--) {
    const prev = headers[i - 1];
    const cur = headers[i];
    if (prev.label === cur.label) {
      prev.width = cur.x + cur.width - prev.x;
      prev.count += cur.count;
      headers.splice(i, 1);
    }
  }

  const gutterBounds = plan.gutters.map((_, g) => {
    if (columns.length === 0) return { left: 0, right: 32 };
    if (g === 0) return { left: 0, right: columnBounds[0].x };
    if (g === columns.length) {
      const left = columnBounds[g - 1].x + NODE_WIDTH;
      return { left, right: left + gutterWidth[g] };
    }
    return { left: columnBounds[g - 1].x + NODE_WIDTH, right: columnBounds[g].x };
  });
  const orderY: Record<string, number> = {};
  nodes.forEach((n) => (orderY[n.id] = pos[n.id].y));
  const lanes = assignLanes(plan, gutterBounds, orderY);
  const rects: RouteRect[] = nodes.map((n) => ({
    id: n.id, x: pos[n.id].x, y: pos[n.id].y, w: NODE_WIDTH, h: heightsById[n.id] ?? NODE_MIN_HEIGHT
  }));
  const route = computeRoutes(rects, edges, plan, lanes, trackTop);
  return { pos, headers, bands, width: x, route };
}

const GroupBandNode = memo(({ data }: NodeProps) => {
  const theme = useTheme();
  const d = data as { width: number; height: number; index: number };
  return (
    <div
      className="contentmodel-group-band"
      style={{
        width: d.width,
        height: d.height,
        borderRadius: 16,
        background: d.index % 2 === 0 ? theme.palette.action.hover : theme.palette.action.selected,
        border: '1px solid ' + theme.palette.divider,
        pointerEvents: 'none'
      }}
    />
  );
});

const ColumnHeaderNode = memo(({ data }: NodeProps) => {
  const d = data as { label: string; count: number };
  return (
    <Box sx={{ width: (data as { width?: number }).width ?? NODE_WIDTH, px: '4px', pb: '4px', borderBottom: 2, borderColor: 'text.secondary', pointerEvents: 'none' }}>
      <Typography variant="subtitle1" fontWeight={700}>
        {d.label}{' '}
        <Typography component="span" variant="caption" color="text.secondary">
          ({d.count})
        </Typography>
      </Typography>
    </Box>
  );
});

const NODE_TYPES = { model: memo(ModelNode), columnHeader: ColumnHeaderNode, groupBand: GroupBandNode } as NodeTypes;

/** Longest-path layering left to right using actual estimated node heights so nodes never overlap. */
export function layeredLayout(
  nodes: GraphNode[],
  edges: GraphEdge[],
  heightsById: Record<string, number> = {}
): Record<string, { x: number; y: number }> {
  const ids = nodes.map((n) => n.id);
  const layer = new Map<string, number>();
  const visiting = new Set<string>();
  const depth = (id: string): number => {
    if (layer.has(id)) return layer.get(id)!;
    if (visiting.has(id)) return 0;
    visiting.add(id);
    let d = 0;
    edges.forEach((e) => {
      if (e.target === id && e.source !== id && ids.includes(e.source)) d = Math.max(d, depth(e.source) + 1);
    });
    visiting.delete(id);
    layer.set(id, d);
    return d;
  };
  ids.forEach(depth);
  const columns = new Map<number, string[]>();
  ids.forEach((id) => {
    const l = layer.get(id) ?? 0;
    if (!columns.has(l)) columns.set(l, []);
    columns.get(l)!.push(id);
  });
  const pos: Record<string, { x: number; y: number }> = {};
  Array.from(columns.keys())
    .sort((a, b) => a - b)
    .forEach((l) => {
      const col = columns.get(l)!;
      col.sort((a, b) => {
        const ka = nodes.find((n) => n.id === a)!;
        const kb = nodes.find((n) => n.id === b)!;
        return (ka.kind + ka.label).localeCompare(kb.kind + kb.label);
      });
      let y = 32;
      col.forEach((id) => {
        pos[id] = { x: 32 + l * (NODE_WIDTH + GAP_X), y };
        y += (heightsById[id] ?? NODE_MIN_HEIGHT) + GAP_Y;
      });
    });
  return pos;
}


function roundedPath(pts: { x: number; y: number }[], r = 8): string {
  if (pts.length < 2) return '';
  let d = 'M ' + pts[0].x + ' ' + pts[0].y;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const a = pts[i - 1];
    const b = pts[i + 1];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y);
    const d2 = Math.hypot(b.x - p.x, b.y - p.y);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    const p1 = { x: p.x - ((p.x - a.x) / (d1 || 1)) * rr, y: p.y - ((p.y - a.y) / (d1 || 1)) * rr };
    const p2 = { x: p.x + ((b.x - p.x) / (d2 || 1)) * rr, y: p.y + ((b.y - p.y) / (d2 || 1)) * rr };
    d += ' L ' + p1.x + ' ' + p1.y + ' Q ' + p.x + ' ' + p.y + ' ' + p2.x + ' ' + p2.y;
  }
  const last = pts[pts.length - 1];
  d += ' L ' + last.x + ' ' + last.y;
  return d;
}

const GutterEdge = ({ id, sourceX, sourceY, targetX, targetY, markerEnd, style, label, data }: EdgeProps) => {
  const route = (data as { route?: RouteInfo } | undefined)?.route?.paths[id];
  let d: string;
  let lx = (sourceX + targetX) / 2;
  let ly = (sourceY + targetY) / 2;
  if (route) {
    const raw = [{ x: sourceX, y: sourceY }, { x: route.outX, y: sourceY }, ...route.tail];
    const pts = raw.filter((p, i) => i === 0 || Math.abs(p.x - raw[i - 1].x) > 0.01 || Math.abs(p.y - raw[i - 1].y) > 0.01);
    d = roundedPath(pts);
    // label on the longest segment
    let best = -1;
    for (let i = 1; i < pts.length; i++) {
      const len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (len > best) {
        best = len;
        lx = (pts[i].x + pts[i - 1].x) / 2;
        ly = (pts[i].y + pts[i - 1].y) / 2;
      }
    }
  } else {
    d = 'M ' + sourceX + ' ' + sourceY + ' L ' + targetX + ' ' + targetY;
  }
  return <BaseEdge id={id} path={d} markerEnd={markerEnd} style={style} label={label} labelX={lx} labelY={ly} />;
};

const EDGE_TYPES = { gutter: GutterEdge } as EdgeTypes;

function DiagramCanvas(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  onOpenType(typeId: string): void;
  onOpenFragment(fragmentId: string): void;
}) {
  const theme = useTheme();
  useReactFlowStyles(props.siteId);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [showFields, setShowFields] = useState<boolean>(() => {
    try {
      const v = window.localStorage.getItem(SHOW_FIELDS_KEY);
      return v === null ? true : v !== 'false';
    } catch {
      return true;
    }
  });
  const [viewportHeight, setViewportHeight] = useState(800);
  const changeShowFields = (on: boolean) => {
    setShowFields(on);
    try {
      window.localStorage.setItem(SHOW_FIELDS_KEY, String(on));
    } catch {
      /* storage unavailable */
    }
  };

  const graph = props.model.graph ?? { nodes: [], edges: [] };
  // Use estimated offsets rather than feeding React Flow's nodeLookup back into nodes (which resets measured state).
  const fieldsById = useMemo(() => new Map((props.model.fields ?? []).map((f) => [f.id, f])), [props.model.fields]);
  const fragmentsById = useMemo(() => new Map((props.model.fragments ?? []).map((f) => [f.id, f])), [props.model.fragments]);

  const { computedNodes, computedEdges, layoutWarning } = useMemo(() => {
    const sectionsByNodeId: Record<string, DiagramSection[]> = {};
    const heightsById: Record<string, number> = {};
    const nodeIdsByRef = new Map<string, string>();
    for (const n of graph.nodes) {
      nodeIdsByRef.set(n.kind + ':' + n.ref, n.id);
      if (n.kind === 'type' || n.kind === 'external') nodeIdsByRef.set('ref:' + n.ref, n.id);
      const secs = buildSectionsForNode(n, props.model, fieldsById, fragmentsById);
      sectionsByNodeId[n.id] = secs;
      heightsById[n.id] = showFields ? estimateNodeHeight(secs) : NODE_MIN_HEIGHT;
    }

    // Build per-field edges for node-selector/embedded fields, plus fragment usage edges
    const es: Edge[] = [];
    const seenEdgeIds = new Set<string>();
    if (!showFields) {
      // Collapsed nodes: one edge per type-to-type (or fragment) relationship from the graph.
      for (const ge of graph.edges ?? []) {
        if (!graph.nodes.some((n) => n.id === ge.source) || !graph.nodes.some((n) => n.id === ge.target)) continue;
        const eid = 'tt:' + ge.source + '->' + ge.target + ':' + ge.kind;
        if (seenEdgeIds.has(eid)) continue;
        seenEdgeIds.add(eid);
        const isFrag = ge.kind === 'fragment';
        const color = isFrag ? theme.palette.secondary.main : theme.palette.primary.main;
        es.push({
          id: eid,
          source: ge.source,
          sourceHandle: 'node-out',
          target: ge.target,
          type: 'smoothstep',
          animated: false,
          style: isFrag ? { stroke: color, strokeDasharray: '6 4' } : { stroke: color },
          markerEnd: { type: MarkerType.ArrowClosed, color }
        });
      }
    }
    for (const n of showFields ? graph.nodes : []) {
      const secs = sectionsByNodeId[n.id] ?? [];
      for (const sec of secs) {
        for (const row of sec.rows) {
          if (row.kind === 'field' && row.isReference) {
            for (const targetTypeRef of row.allowedTypes) {
              const targetId = nodeIdsByRef.get('type:' + targetTypeRef) ?? nodeIdsByRef.get('external:' + targetTypeRef) ?? nodeIdsByRef.get('ref:' + targetTypeRef);
              if (!targetId) continue;
              const eid = 'ref:' + n.id + ':' + row.handleId + '->' + targetId;
              if (seenEdgeIds.has(eid)) continue;
              seenEdgeIds.add(eid);
              const color = theme.palette.primary.main;
              es.push({
                id: eid,
                source: n.id,
                sourceHandle: row.handleId,
                target: targetId,
                type: 'smoothstep',
                animated: false,
                label: row.itemMode === 'embedded' ? row.label + ' (embedded)' : row.label,
                style: { stroke: color },
                markerEnd: { type: MarkerType.ArrowClosed, color }
              });
            }
          } else if (row.kind === 'fragment-header') {
            const targetId = nodeIdsByRef.get('fragment:' + row.fragmentId);
            if (!targetId) continue;
            const eid = 'frag:' + n.id + ':' + row.handleId + '->' + targetId;
            if (seenEdgeIds.has(eid)) continue;
            seenEdgeIds.add(eid);
            const color = theme.palette.secondary.main;
            es.push({
              id: eid,
              source: n.id,
              sourceHandle: row.handleId,
              target: targetId,
              type: 'smoothstep',
              animated: false,
              label: 'uses',
              style: { stroke: color, strokeDasharray: '6 4' },
              markerEnd: { type: MarkerType.ArrowClosed, color }
            });
          }
        }
      }
    }

    // Approximate field-handle offsets are replaced by measured offsets after React Flow initializes.
    const offsets: Record<string, number> = {};
    graph.nodes.forEach((n) => {
      let y = 6 + HEADER_HEIGHT;
      const secs = showFields ? sectionsByNodeId[n.id] ?? [] : [];
      secs.forEach((sec, si) => {
        if (si === 0) y += 6;
        if (sec.title) y += SECTION_HEADER_HEIGHT;
        sec.rows.forEach((row) => {
          offsets[n.id + '\u0000' + row.handleId] = y + ROW_HEIGHT / 2;
          y += ROW_HEIGHT;
        });
        y += 4;
      });
    });
    const layoutEdges: LayoutEdge[] = es.map((e) => {
      const key = e.source + '\u0000' + (e.sourceHandle ?? '');
      return {
        id: e.id,
        source: e.source,
        target: e.target,
        sourceOffset: offsets[key] ?? (heightsById[e.source] ?? NODE_MIN_HEIGHT) / 2
      };
    });
    let layout: ReturnType<typeof columnLayout>;
    let layoutWarning: string | null = null;
    try {
      layout = columnLayout(graph.nodes, heightsById, viewportHeight, layoutEdges);
      const invalid = graph.nodes.some((n) => {
        const p = layout.pos[n.id];
        return !p || !Number.isFinite(p.x) || !Number.isFinite(p.y);
      });
      if (invalid) throw new Error('Layout produced non-finite node positions');
    } catch (err) {
      layoutWarning = 'Routed layout failed (' + (err instanceof Error ? err.message : String(err)) + '); using simple column layout.';
      const fallbackPos = layeredLayout(graph.nodes, graph.edges, heightsById);
      layout = { pos: fallbackPos, headers: [], bands: [], width: 1200, route: { paths: {} } };
    }
    const pos = layout.pos;
    // Give every type its own color; its outgoing lines use the same color. Hues step by the golden
    // angle in layout order so neighbouring types get clearly different colors.
    const colorById: Record<string, string> = {};
    graph.nodes
      .slice()
      .sort((a, b) => ((pos[a.id]?.x ?? 0) - (pos[b.id]?.x ?? 0)) || ((pos[a.id]?.y ?? 0) - (pos[b.id]?.y ?? 0)))
      .forEach((n, i) => {
        colorById[n.id] = n.kind === 'external'
          ? theme.palette.grey[500]
          : 'hsl(' + Math.round((i * 137.508) % 360) + ', 70%, ' + (theme.palette.mode === 'dark' ? '62%' : '42%') + ')';
      });
    const ns: Node[] = graph.nodes.map((n) => ({
      id: n.id,
      type: 'model',
      position: pos[n.id] ?? { x: 0, y: 0 },
      data: {
        node: n,
        sections: sectionsByNodeId[n.id] ?? [],
        onOpenHeader: (gn: GraphNode) => {
          if (gn.kind === 'type') props.onOpenType(gn.ref);
          if (gn.kind === 'fragment') props.onOpenFragment(gn.ref);
        },
        onOpenField: (fid: string) => setEditingFieldId(fid),
        onOpenFragment: (frid: string) => props.onOpenFragment(frid),
        showFields,
        color: colorById[n.id]
      } satisfies ModelNodeData,
      draggable: true
    }));

    layout.bands.forEach((b) => {
      ns.push({
        id: b.id,
        type: 'groupBand',
        position: { x: b.x, y: b.y },
        data: { width: b.width, height: b.height, index: b.index },
        draggable: false,
        selectable: false,
        connectable: false,
        zIndex: -2,
        style: { pointerEvents: 'none' }
      });
    });

    layout.headers.forEach((h) => {
      ns.push({
        id: h.id,
        type: 'columnHeader',
        position: { x: h.x, y: 0 },
        data: { label: h.label, count: h.count, width: h.width },
        draggable: false,
        selectable: false,
        connectable: false
      });
    });

    const hasRoutes = Object.keys(layout.route.paths).length > 0;
    es.forEach((e) => {
      e.type = hasRoutes ? 'gutter' : 'smoothstep';
      e.zIndex = 0;
      e.data = { ...(e.data ?? {}), route: layout.route };
      const c = colorById[e.source];
      if (c) {
        e.style = { ...(e.style ?? {}), stroke: c, strokeWidth: 2 };
        e.markerEnd = { type: MarkerType.ArrowClosed, color: c };
        e.labelStyle = { fill: c, fontWeight: 600 };
      }
    });
    ns.forEach((n) => {
      if (n.type === 'model') n.zIndex = 2;
    });

    return { computedNodes: ns, computedEdges: es, layoutWarning };
  }, [graph, props.model, fieldsById, fragmentsById, theme, showFields, viewportHeight]);

  const [nodes, setNodes, onNodesChange] = useNodesState(computedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(computedEdges);
  useEffect(() => {
    setNodes(computedNodes);
    setEdges(computedEdges);
  }, [computedNodes, computedEdges, setNodes, setEdges]);

  const editingField = editingFieldId ? fieldsById.get(editingFieldId) ?? null : null;
  const rf = useReactFlow();
  const nodesReady = useNodesInitialized();
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const layoutWidth = (nodes as any) && (useMemo as any) ? 0 : 0;

  /**
   * Fit the diagram to the available width at a readable zoom and align to the top,
   * so the user scrolls vertically instead.
   */
  const fitNicely = useCallback(() => {
    const el = canvasRef.current;
    if (!el || nodes.length === 0) return;
    const bounds = rf.getNodesBounds(nodes);
    const cw = el.clientWidth;
    const ch = el.clientHeight;
    if (!cw || !ch || !bounds.width || !bounds.height) return;
    const pad = 16;
    const zoomW = (cw - pad * 2) / bounds.width;
    const zoom = Math.min(1, Math.max(READABLE_MIN_ZOOM, zoomW));
    const x = bounds.width * zoom <= cw - pad * 2
      ? (cw - bounds.width * zoom) / 2 - bounds.x * zoom
      : pad - bounds.x * zoom;
    const y = pad - bounds.y * zoom;
    rf.setViewport({ x, y, zoom }, { duration: 200 });
  }, [rf, nodes]);

  useEffect(() => {
    if (!nodesReady) return;
    const t = window.setTimeout(fitNicely, 50);
    return () => window.clearTimeout(t);
  }, [nodesReady, fitNicely]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const update = () => {
      const h = el.clientHeight;
      if (h > 0) setViewportHeight((prev) => (Math.abs(prev - h) > 8 ? h : prev));
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Re-fit after the Show fields switch changes the layout.
  useEffect(() => {
    if (!nodesReady) return;
    const t = window.setTimeout(fitNicely, 80);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showFields]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let t: number | undefined;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(fitNicely, 120);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [fitNicely]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%', minHeight: 540 }}>
      <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Chip size="small" color="primary" label="Page type" />
        <Chip size="small" color="info" label="Component type" />
        <Chip size="small" color="secondary" variant="outlined" label="Fragment" />
        <Button size="small" variant="outlined" onClick={fitNicely} data-testid="diagram-fit">
          Fit
        </Button>
        <FormControlLabel
          sx={{ ml: '4px', mr: '4px' }}
          control={
            <Switch
              size="small"
              checked={showFields}
              onChange={(e) => changeShowFields(e.target.checked)}
              inputProps={{ 'aria-label': 'Show fields' }}
              data-testid="diagram-show-fields"
            />
          }
          label={<Typography variant="body2">Show fields</Typography>}
        />
        <Typography variant="caption" color="text.secondary">
          {showFields ? 'Solid arrows start from item-selector fields.' : 'Solid arrows link types.'} Dashed arrows show fragment usage. Click a header to edit the type, or a field row to edit that field.
        </Typography>
      </Box>
      {layoutWarning && <Alert severity="warning">{layoutWarning}</Alert>}
      <Box ref={canvasRef} className="contentmodel-flow-canvas" sx={{ flexGrow: 1, minHeight: 500, border: 1, borderColor: 'divider', borderRadius: 1 }}>
        {nodes.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ p: '16px' }}>
            No types yet.
          </Typography>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={NODE_TYPES}
            minZoom={0.2}
            maxZoom={1.75}
            panOnScroll
            zoomOnScroll={false}
            panOnDrag
            zoomOnPinch
            zoomActivationKeyCode={['Control', 'Meta']}
            preventScrolling
            nodesConnectable={false}
            edgeTypes={EDGE_TYPES}
            elevateEdgesOnSelect={false}
            defaultEdgeOptions={{ zIndex: 0 }}
            proOptions={{ hideAttribution: true }}
          >
            <Background gap={24} size={1.5} color={theme.palette.divider} bgColor={theme.palette.background.default} />
            <Controls showInteractive={false} />
          </ReactFlow>
        )}
      </Box>
      {editingField && (
        <FieldEditorDialog
          siteId={props.siteId}
          model={props.model}
          field={editingField}
          isNew={false}
          canEdit={props.canEdit}
          onClose={() => setEditingFieldId(null)}
          onSaved={(f, r) => {
            setEditingFieldId(null);
            const regen = (r.regenerated ?? []).filter((x) => x.written).map((x) => x.typeId);
            props.notify('Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''), 'success');
            props.reload();
          }}
        />
      )}
    </Box>
  );
}

export function DiagramView(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  onOpenType(typeId: string): void;
  onOpenFragment(fragmentId: string): void;
}) {
  return (
    <ErrorBoundary name="Diagram">
      <ReactFlowProvider>
        <DiagramCanvas {...props} />
      </ReactFlowProvider>
    </ErrorBoundary>
  );
}

export default DiagramView;
