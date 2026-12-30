/*
 * Content Model Manager - type builder modeled on Studio 5's content type builder.
 * Fields are always chosen from the shared library.
 */

import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded';
import UnfoldMoreRoundedIcon from '@mui/icons-material/UnfoldMoreRounded';
import UnfoldLessRoundedIcon from '@mui/icons-material/UnfoldLessRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import { FieldDef, FRAGMENTS_ENABLED, Member, ModelList, TypeDef, TypeSection, xmlIdOf } from './api';
import { Icon } from './common';
import { getControlSpec } from './controls';
import PropertiesPanel, { PropertyMap } from './PropertiesPanel';
import { getPropertyDescriptors } from './propertyDescriptors';

type Path = number[];
type Selection = { kind: 'type' } | { kind: 'section'; section: number } | { kind: 'field'; section: number; path: Path };
type Picker = { section: number; parent?: Path };
type Drag = { section: number; parent: Path | null; index: number };

export interface TypeBuilderProps {
  draft: TypeDef;
  model: ModelList;
  canEdit: boolean;
  isNew: boolean;
  update(patch: Partial<TypeDef>): void;
  onNewField(insert: (field: FieldDef) => void): void;
  onEditField(field: FieldDef): void;
  children?: React.ReactNode;
}

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const same = (a?: Path | null, b?: Path | null) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

function clean(m: Member): Member {
  if (m.overrides && Object.keys(m.overrides).length === 0) delete m.overrides;
  if (!m.control) {
    delete m.control;
    delete m.controlProperties;
  }
  if (m.controlProperties && Object.keys(m.controlProperties).length === 0) delete m.controlProperties;
  return m;
}

function baseId(f: FieldDef): string {
  return f.xmlId || xmlIdOf(f);
}

function display(v: unknown): string {
  if (v === undefined || v === null || v === '') return '—';
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

function StudioIcon({ name, fallback }: { name: string; fallback: React.ReactNode }) {
  const icons = (window as any).craftercms?.icons;
  const C = icons?.[name]?.default ?? icons?.[name];
  if (typeof C !== 'function' && !(typeof C === 'object' && C !== null && '$typeof' in C)) {
    return <Icon>{fallback}</Icon>;
  }
  return (
    <React.Suspense fallback={null}>
      <C fontSize="small" />
    </React.Suspense>
  );
}

function ControlIcon({ control }: { control: string }) {
  const name = control === 'repeat' ? 'RepeatGroup' : control === 'node-selector' ? 'NodeSelector' : 'ContentTypeField';
  return <StudioIcon name={name} fallback={<ArticleRoundedIcon fontSize="small" />} />;
}

function PanelSection({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Box sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1, overflow: 'hidden' }}>
      <Box sx={{ px: 2, py: 1.25, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography sx={{ flexGrow: 1 }}>{title}</Typography>
        {action}
      </Box>
      <Box sx={{ px: 2, pb: 2, pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</Box>
    </Box>
  );
}

function ReadOnly({ label, value }: { label: string; value: unknown }) {
  const text = display(value);
  return <TextField fullWidth size="small" label={label} value={text} multiline={text.length > 80 || text.indexOf('\n') >= 0} slotProps={{ input: { readOnly: true } }} InputLabelProps={{ shrink: true }} />;
}

export function TypeBuilder(props: TypeBuilderProps) {
  const { draft, model, canEdit, isNew, update } = props;
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const fields = React.useMemo(() => new Map((model.fields ?? []).map((f) => [f.id, f])), [model.fields]);
  const [selection, setSelection] = React.useState<Selection | null>(isNew ? { kind: 'type' } : null);
  const [expanded, setExpanded] = React.useState<Record<number, boolean>>({});
  const [picker, setPicker] = React.useState<Picker | null>(null);
  const [search, setSearch] = React.useState('');
  const [controlFilter, setControlFilter] = React.useState('');
  const [deleteMenu, setDeleteMenu] = React.useState<HTMLElement | null>(null);
  const [drag, setDrag] = React.useState<Drag | null>(null);
  const [dropHint, setDropHint] = React.useState<string | null>(null);
  const container = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(1200);

  React.useEffect(() => {
    const el = container.current;
    if (!el) return;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (isNew) setSelection({ kind: 'type' });
  }, [isNew]);

  const fieldOf = (m?: Member): FieldDef | undefined => (m && m.kind === 'field' ? fields.get(m.ref) : undefined);
  const controlOf = (m: Member): string => {
    const f = fieldOf(m);
    return String(m.overrides?.control || m.control || f?.control || 'input');
  };
  const nameOf = (m: Member): string => {
    const f = fieldOf(m);
    return String(m.overrides?.xmlId || (f ? baseId(f) : m.ref));
  };
  const requiredOf = (m: Member): boolean => {
    const v = m.overrides?.required;
    return v != null ? v === true || String(v) === 'true' : !!fieldOf(m)?.required;
  };
  const childrenOf = (m: Member): Member[] => {
    const f = fieldOf(m);
    const list: Member[] = Array.isArray(m.overrides?.members) ? m.overrides!.members : f?.members ?? [];
    const extra = m.overrides?.children;
    if (!extra || typeof extra !== 'object') return list;
    return list.map((c) => (extra[c.ref] && typeof extra[c.ref] === 'object' ? { ...c, overrides: { ...(c.overrides ?? {}), ...extra[c.ref] } } : c));
  };
  const isOverridden = (m: Member): boolean => {
    const f = fieldOf(m);
    return !!(
      (f && controlOf(m) !== f.control) ||
      (m.controlProperties && Object.keys(m.controlProperties).length) ||
      (m.overrides && Object.keys(m.overrides).length)
    );
  };

  const getMember = (section: number, path: Path): Member | undefined => {
    let m = draft.sections[section]?.members[path[0]];
    for (let i = 1; i < path.length && m; i++) m = childrenOf(m)[path[i]];
    return m;
  };

  // Rewrite only the affected branches. Edits inside a repeat group are stored on this type's placement.
  const changeList = (section: number, parent: Path | null, change: (list: Member[]) => Member[]) => {
    if (!canEdit) return;
    const sections = clone(draft.sections);
    if (!sections[section]) return;
    const setChildren = (m: Member, list: Member[]) => {
      m.overrides = { ...(m.overrides ?? {}), members: clone(list) };
      delete m.overrides.children;
    };
    let list = sections[section].members;
    let owner: Member | null = null;
    const owners: Member[] = [];
    if (parent) {
      // Locate owners by walking; clone child lists before mutating.
      let current: Member | undefined = sections[section].members[parent[0]];
      for (let i = 0; i < parent.length && current; i++) {
        owner = current;
        owners.push(current);
        const kids = clone(childrenOf(current));
        setChildren(current, kids);
        list = current.overrides!.members;
        if (i + 1 < parent.length) current = list[parent[i + 1]];
      }
    }
    const next = change(clone(list));
    if (owner) owner.overrides!.members = next;
    else sections[section].members = next;
    update({ sections });
  };

  const getList = (section: number, parent: Path | null): Member[] => {
    if (!parent) return draft.sections[section]?.members ?? [];
    const p = getMember(section, parent);
    return p ? childrenOf(p) : [];
  };

  const changeMember = (section: number, path: Path, change: (m: Member) => Member) => {
    const parent = path.length > 1 ? path.slice(0, -1) : null;
    const index = path[path.length - 1];
    changeList(section, parent, (list) => list.map((m, i) => (i === index ? clean(change(clone(m))) : m)));
  };

  const changeSection = (section: number, patch: Partial<TypeSection>) =>
    update({ sections: draft.sections.map((s, i) => (i === section ? { ...s, ...patch } : s)) });

  const isExpanded = (i: number) => expanded[i] ?? true;

  const scopeIds = (list: Member[]) => new Set(list.map(nameOf));

  const contains = (f: FieldDef | undefined, target: string, seen: Set<string> = new Set()): boolean => {
    if (!f || seen.has(f.id)) return false;
    if (f.id === target) return true;
    seen.add(f.id);
    return (f.members ?? []).some((c) => c.kind === 'field' && contains(fields.get(c.ref), target, seen));
  };

  const blocked = (f: FieldDef, target: Picker): string | null => {
    const list = getList(target.section, target.parent ?? null);
    if (scopeIds(list).has(baseId(f))) return 'Already in this ' + (target.parent ? 'repeat group' : 'section');
    if (!target.parent) {
      if (draft.sections.some((s) => s.members.some((m) => nameOf(m) === baseId(f)))) return 'Already used in this type';
    } else {
      for (let i = 1; i <= target.parent.length; i++) {
        const ancestor = getMember(target.section, target.parent.slice(0, i));
        if (ancestor && contains(f, ancestor.ref)) return 'Would create a repeat cycle';
      }
    }
    return null;
  };

  const openPicker = (section: number, parent?: Path) => {
    setSearch('');
    setControlFilter('');
    setPicker({ section, parent });
  };

  const insert = (target: Picker, f: FieldDef) => {
    const parent = target.parent ?? null;
    const index = getList(target.section, parent).length;
    changeList(target.section, parent, (list) => [...list, { kind: 'field', ref: f.id }]);
    setPicker(null);
    setExpanded((e) => ({ ...e, [target.section]: true }));
    setSelection({ kind: 'field', section: target.section, path: [...(parent ?? []), index] });
  };

  const removeAt = (section: number, path: Path) => {
    const parent = path.length > 1 ? path.slice(0, -1) : null;
    const index = path[path.length - 1];
    changeList(section, parent, (list) => list.filter((_, i) => i !== index));
    setSelection(null);
  };

  const moveTop = (fromSection: number, fromIndex: number, toSection: number, toIndex: number) => {
    if (!canEdit) return;
    const sections = clone(draft.sections);
    const item = sections[fromSection]?.members[fromIndex];
    if (!item || !sections[toSection]) return;
    sections[fromSection].members.splice(fromIndex, 1);
    let index = toIndex;
    if (fromSection === toSection && fromIndex < toIndex) index--;
    index = Math.max(0, Math.min(index, sections[toSection].members.length));
    sections[toSection].members.splice(index, 0, item);
    update({ sections });
    setSelection({ kind: 'field', section: toSection, path: [index] });
  };

  const dropAt = (section: number, parent: Path | null, index: number) => {
    const d = drag;
    setDrag(null);
    setDropHint(null);
    if (!d || !canEdit) return;
    if (!d.parent && !parent) {
      moveTop(d.section, d.index, section, index);
    } else if (d.parent && parent && d.section === section && same(d.parent, parent)) {
      changeList(section, parent, (list) => {
        const [item] = list.splice(d.index, 1);
        let at = index;
        if (d.index < index) at--;
        list.splice(Math.max(0, Math.min(at, list.length)), 0, item);
        return list;
      });
      setSelection(null);
    }
  };

  const canDrop = (section: number, parent: Path | null) =>
    !!drag && canEdit && ((!drag.parent && !parent) || (drag.section === section && same(drag.parent, parent)));

  const dropProps = (section: number, parent: Path | null, index: number, key: string, positional = false) => ({
    onDragOver: (e: React.DragEvent<HTMLElement>) => {
      const library = e.dataTransfer.types.indexOf('application/x-content-model-field') >= 0;
      if (!canEdit || (!library && !canDrop(section, parent))) return;
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = library ? 'copy' : 'move';
      setDropHint(key);
    },
    onDrop: (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const library = e.dataTransfer.getData('application/x-content-model-field');
      let at = index;
      if (positional) {
        const rect = e.currentTarget.getBoundingClientRect();
        if (e.clientY > rect.top + rect.height / 2) at++;
      }
      if (library && canEdit) {
        const f = fields.get(library);
        const target = { section, parent: parent ?? undefined };
        if (f && !blocked(f, target)) {
          changeList(section, parent, (list) => {
            list.splice(Math.min(at, list.length), 0, { kind: 'field', ref: f.id });
            return list;
          });
          setSelection({ kind: 'field', section, path: [...(parent ?? []), at] });
        }
        setDrag(null);
        setDropHint(null);
        return;
      }
      dropAt(section, parent, at);
    }
  });

  const move = (section: number, path: Path, delta: number) => {
    const parent = path.length > 1 ? path.slice(0, -1) : null;
    const i = path[path.length - 1];
    const j = i + delta;
    if (j < 0 || j >= getList(section, parent).length) return;
    changeList(section, parent, (list) => {
      [list[i], list[j]] = [list[j], list[i]];
      return list;
    });
    setSelection({ kind: 'field', section, path: [...(parent ?? []), j] });
  };

  const renderMember = (m: Member, section: number, path: Path, ancestors: string[] = []): React.ReactNode => {
    if (m.kind === 'fragment' && !FRAGMENTS_ENABLED) return null;
    const f = fieldOf(m);
    const fr = m.kind === 'fragment' ? model.fragments.find((x) => x.id === m.ref) : undefined;
    const control = controlOf(m);
    const repeat = !!f && control === 'repeat';
    const parent = path.length > 1 ? path.slice(0, -1) : null;
    const index = path[path.length - 1];
    const key = section + ':' + path.join('.');
    const selected = selection?.kind === 'field' && selection.section === section && same(selection.path, path);
    const missing = !f && !fr;
    const required = f ? requiredOf(m) : false;
    const select = () => setSelection({ kind: 'field', section, path });
    return (
      <Box
        key={key}
        sx={{
          position: 'relative',
          mb: 1,
          width: '100%',
          bgcolor: selected ? 'action.selected' : dark ? 'grey.800' : 'grey.200',
          borderRadius: repeat ? 2 : 10,
          border: '1px solid',
          borderColor: missing ? 'error.main' : selected ? 'primary.main' : 'transparent',
          outline: dropHint === key ? '2px dashed' : undefined,
          outlineColor: 'primary.main',
          overflow: 'hidden'
        }}
        {...dropProps(section, parent, index, key, true)}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            '&:hover': selected ? undefined : { bgcolor: 'action.hover' },
            '&:hover .type-builder-row-actions, &:focus-within .type-builder-row-actions': { opacity: 1 }
          }}
        >
          {canEdit && (
            <Box
              component="span"
              draggable
              aria-label="Drag to reorder"
              title="Drag to reorder"
              onDragStart={(e: React.DragEvent) => {
                e.stopPropagation();
                setDrag({ section, parent, index });
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', key);
              }}
              onDragEnd={() => {
                setDrag(null);
                setDropHint(null);
              }}
              sx={{ display: 'flex', alignItems: 'center', pl: 1, cursor: 'grab', color: 'text.secondary', alignSelf: 'stretch' }}
            >
              <Icon>
                <DragIndicatorRoundedIcon fontSize="small" />
              </Icon>
            </Box>
          )}
          <ButtonBase
            onClick={select}
            aria-pressed={selected}
            sx={{ flex: 1, minWidth: 0, px: 1.5, pl: canEdit ? 0.75 : 1.5, py: 0.75, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, textAlign: 'left' }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0, flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', color: 'text.secondary' }}>
                <ControlIcon control={control} />
              </Box>
              <Typography component="strong" sx={{ fontWeight: 600 }} color={missing ? 'error' : 'text.primary'}>
                {missing ? 'Missing field "' + m.ref + '"' : f ? String(m.overrides?.label ?? f.label ?? f.id) : fr!.label}
                {required && (
                  <Box component="span" sx={{ color: 'error.main', ml: 0.25 }} aria-label="required">
                    *
                  </Box>
                )}
              </Typography>
              <Typography component="span" variant="body2">
                ({nameOf(m)})
              </Typography>
              {isOverridden(m) && <Chip size="small" color="secondary" variant="outlined" label="overridden" sx={{ height: 20 }} />}
            </Box>
            <Typography variant="body2" color="text.secondary">
              {getControlSpec(control).label}
            </Typography>
          </ButtonBase>
          {canEdit && (
            <Box className="type-builder-row-actions" sx={{ display: 'flex', pr: 0.5, opacity: selected ? 1 : 0.35 }}>
              <IconButton size="small" aria-label="Move up" disabled={index === 0} onClick={() => move(section, path, -1)} sx={{ p: 0.25 }}>
                <Icon>
                  <ArrowUpwardRoundedIcon sx={{ fontSize: 16 }} />
                </Icon>
              </IconButton>
              <IconButton size="small" aria-label="Move down" disabled={index === getList(section, parent).length - 1} onClick={() => move(section, path, 1)} sx={{ p: 0.25 }}>
                <Icon>
                  <ArrowDownwardRoundedIcon sx={{ fontSize: 16 }} />
                </Icon>
              </IconButton>
            </Box>
          )}
        </Box>
        {repeat && !ancestors.includes(m.ref) && (
          <Box
            sx={{ p: 1, pt: 0, '& > :empty-marker': { display: 'none' } }}
            {...dropProps(section, path, childrenOf(m).length, key + ':children')}
          >
            {childrenOf(m).map((c, ci) => renderMember(c, section, [...path, ci], [...ancestors, m.ref]))}
            {canEdit && (
              <Button size="small" onClick={() => openPicker(section, path)}>
                Add Field
              </Button>
            )}
          </Box>
        )}
      </Box>
    );
  };

  const systemRow = (label: string, id: string, required: boolean, control: string) => (
    <Box key={id} sx={{ mb: 1, px: 1.5, py: 0.75, borderRadius: 10, bgcolor: dark ? 'grey.800' : 'grey.200', display: 'flex', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography component="strong" sx={{ fontWeight: 600 }}>
          {label}
          {required && (
            <Box component="span" sx={{ color: 'error.main' }}>
              *
            </Box>
          )}
        </Typography>
        <Typography component="span" variant="body2">
          ({id})
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary">
        {control} · automatic
      </Typography>
    </Box>
  );

  const reorderSections = (from: number, to: number) => {
    if (to < 0 || to >= draft.sections.length) return;
    const sections = draft.sections.slice();
    [sections[from], sections[to]] = [sections[to], sections[from]];
    update({ sections });
    setExpanded({});
    setSelection({ kind: 'section', section: to });
  };

  const removeSelected = () => {
    setDeleteMenu(null);
    if (!selection) return;
    if (selection.kind === 'section') {
      update({ sections: draft.sections.filter((_, i) => i !== selection.section) });
      setExpanded({});
      setSelection(null);
    } else if (selection.kind === 'field') removeAt(selection.section, selection.path);
  };

  const renderFieldPanel = (section: number, path: Path, m: Member) => {
    const f = fieldOf(m);
    if (!f) {
      return (
        <PanelSection title="Field">
          <Typography color="error">Missing field "{m.ref}"</Typography>
        </PanelSection>
      );
    }
    const ov = m.overrides ?? {};
    const control = controlOf(m);
    const prim = (model.primitives ?? []).find((p) => p.id === f.primitive);
    const compatible = Array.from(new Set([...(prim?.controls ?? [f.control]), f.control, ...(f.id === 'file-name' ? ['file-name', 'auto-filename'] : [])]));
    const spec = getControlSpec(control);
    const choices = compatible.indexOf(control) >= 0 ? compatible : [...compatible, control];
    const edit = (fn: (next: Member) => void) =>
      changeMember(section, path, (next) => {
        fn(next);
        return next;
      });
    const setOverride = (key: string, value: any) =>
      edit((next) => {
        const o = { ...(next.overrides ?? {}) };
        if (value === undefined) delete o[key];
        else o[key] = value;
        next.overrides = o;
      });
    const overridden = isOverridden(m);
    const setControl = (nextControl: string) =>
      edit((next) => {
        delete next.control;
        delete next.controlProperties;
        const o = { ...(next.overrides ?? {}) };
        delete o.control;
        if (o.properties) {
          const properties = { ...o.properties };
          getPropertyDescriptors(control).properties.forEach((p) => {
            delete properties[p.key];
          });
          if (Object.keys(properties).length) o.properties = properties;
          else delete o.properties;
        }
        if (nextControl !== f.control) {
          // Keep structural repeat members visible when changing to or from a repeat control.
          next.control = nextControl;
        }
        next.overrides = o;
      });

    const reset = () =>
      edit((next) => {
        delete next.control;
        delete next.controlProperties;
        const old = next.overrides ?? {};
        const keep: Record<string, any> = {};
        // Node-selector configuration and repeat-group membership are separate from these overrides.
        ['allowedTypes', 'itemMode', 'members', 'children'].forEach((k) => {
          if (old[k] !== undefined) keep[k] = old[k];
        });
        next.overrides = keep;
      });

    const effectiveProps: Record<string, any> = { ...(f.properties ?? {}) };
    if (control !== f.control) Object.assign(effectiveProps, m.controlProperties ?? {});
    Object.entries(ov.properties ?? {}).forEach(([k, v]) => {
      if (v === null) delete effectiveProps[k];
      else effectiveProps[k] = v;
    });

    const variable = nameOf(m);
    const variableValid = /^[A-Za-z_][A-Za-z0-9_.-]*$/.test(variable);
    const node = control === 'node-selector' || f.control === 'node-selector';
    const constraintEntries = Object.entries(f.constraints ?? {});
    const libraryConstraints = getControlSpec(f.control).constraints;

    return (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, pb: 2 }}>
          <ControlIcon control={control} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography>{spec.label}</Typography>
            <Typography variant="body2" color="text.secondary">
              {spec.description || control}
            </Typography>
          </Box>
          {overridden && <Chip size="small" color="secondary" variant="outlined" label="overridden" />}
        </Box>

        <PanelSection
          title="Library Field"
          action={
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={() => props.onEditField(f)}
            >
              {canEdit ? 'Edit field' : 'View field'}
            </Link>
          }
        >
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
            Editing the library field updates every type using it.
          </Typography>
          <ReadOnly label="Label" value={ov.label ?? f.label} />
          <ReadOnly label="Help" value={ov.help ?? f.help} />
          <ReadOnly label="Default value" value={ov.defaultValue ?? f.defaultValue} />
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Constraints
            </Typography>
            {constraintEntries.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No constraints
              </Typography>
            ) : (
              constraintEntries.map(([k, v]) => (
                <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.25 }}>
                  <Typography variant="body2" color="text.secondary">
                    {libraryConstraints.find((c) => c.key === k)?.label ?? k}
                  </Typography>
                  <Typography variant="body2">{display(v)}</Typography>
                </Box>
              ))
            )}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.25 }}>
              <Typography variant="body2" color="text.secondary">
                Required by default
              </Typography>
              <Typography variant="body2">{f.required ? 'Yes' : 'No'}</Typography>
            </Box>
          </Box>
        </PanelSection>

        <PanelSection
          title="Overrides for this type"
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {overridden && <Chip size="small" color="secondary" variant="outlined" label="overridden" />}
              <Button size="small" disabled={!canEdit || !overridden} onClick={reset}>
                Reset
              </Button>
            </Box>
          }
        >
          <TextField
            fullWidth
            size="small"
            label="Variable Name"
            value={variable}
            disabled={!canEdit}
            error={!variableValid}
            helperText={
              variableValid
                ? 'Library default: ' + baseId(f)
                : 'Use letters, numbers, underscores, hyphens or periods, starting with a letter or underscore.'
            }
            onChange={(e) => {
              const value = e.target.value;
              setOverride('xmlId', value === baseId(f) || value === '' ? undefined : value);
            }}
          />
          <TextField
            select
            fullWidth
            size="small"
            label="Required"
            value={ov.required == null ? 'default' : requiredOf(m) ? 'required' : 'optional'}
            disabled={!canEdit}
            onChange={(e) => setOverride('required', e.target.value === 'default' ? undefined : e.target.value === 'required')}
          >
            <MenuItem value="default">Use library default ({f.required ? 'required' : 'optional'})</MenuItem>
            <MenuItem value="required">Required</MenuItem>
            <MenuItem value="optional">Optional</MenuItem>
          </TextField>
          <TextField select fullWidth size="small" label="Control" value={control} disabled={!canEdit} onChange={(e) => setControl(e.target.value)}>
            {choices.map((c) => (
              <MenuItem key={c} value={c} disabled={compatible.indexOf(c) < 0}>
                {getControlSpec(c).label}
                {c === f.control ? ' (default)' : compatible.indexOf(c) < 0 ? ' (imported)' : ''}
              </MenuItem>
            ))}
          </TextField>
          {node && (
            <Button size="small" sx={{ alignSelf: 'flex-start' }} onClick={() => props.onEditField(f)}>
              Node selector settings are in the library field
            </Button>
          )}
        </PanelSection>

        {(['properties', 'constraints'] as const).map((bag) => {
          const base: PropertyMap = {};
          if (bag === 'properties') {
            Object.assign(base, f.properties ?? {});
            if (control !== f.control) Object.assign(base, m.controlProperties ?? {});
          } else {
            Object.assign(base, f.constraints ?? {});
          }
          const current: PropertyMap = { ...base };
          const overrides: PropertyMap = ov[bag] ?? {};
          Object.entries(overrides).forEach(([k, v]) => {
            if (v === null) delete current[k];
            else current[k] = v;
          });
          const descriptors = getPropertyDescriptors(control)[bag];
          if (
            bag === 'constraints' &&
            descriptors.length === 0 &&
            Object.keys(current).filter((k) => k !== 'required').length === 0
          ) {
            return null;
          }
          return (
            <PanelSection key={bag} title={bag === 'properties' ? 'Options' : 'Constraints'}>
              <PropertiesPanel
                key={control + ':' + bag}
                control={control}
                kind={bag}
                value={current}
                disabled={!canEdit}
                overridden={Object.keys(overrides)}
                onChange={(next, changedKey, changedValue) =>
                  edit((member) => {
                    const o = { ...(member.overrides ?? {}) };
                    const values = { ...(o[bag] ?? {}) };
                    Array.from(new Set([...Object.keys(current), ...Object.keys(next)])).forEach((k) => {
                      const before = Object.prototype.hasOwnProperty.call(current, k);
                      const after = Object.prototype.hasOwnProperty.call(next, k);
                      if (!after && before) {
                        if (Object.prototype.hasOwnProperty.call(base, k)) values[k] = null;
                        else delete values[k];
                      } else if (after && (!before || JSON.stringify(current[k]) !== JSON.stringify(next[k]) || k === changedKey)) {
                        values[k] = next[k];
                      }
                    });
                    if (changedValue !== undefined && changedKey && !Object.prototype.hasOwnProperty.call(next, changedKey)) {
                      values[changedKey] = changedValue;
                    }
                    o[bag] = values;
                    member.overrides = o;
                  })
                }
                onReset={(k) =>
                  edit((member) => {
                    const o = { ...(member.overrides ?? {}) };
                    const values = { ...(o[bag] ?? {}) };
                    delete values[k];
                    if (Object.keys(values).length) o[bag] = values;
                    else delete o[bag];
                    member.overrides = o;
                  })
                }
              />
            </PanelSection>
          );
        })}

        {node && (
          <PanelSection title="Node Selector">
            <ReadOnly label="Item mode" value={ov.itemMode ?? (f.itemMode || 'shared')} />
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Allowed types
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                {((ov.allowedTypes ?? f.allowedTypes ?? []) as string[]).map((t) => (
                  <Chip key={t} size="small" label={model.types.find((x) => x.id === t)?.label || t} />
                ))}
                {(ov.allowedTypes ?? f.allowedTypes ?? []).length === 0 && (
                  <Typography variant="body2" color="text.secondary">
                    None
                  </Typography>
                )}
              </Box>
            </Box>
          </PanelSection>
        )}

        {path.length === 1 && canEdit && draft.sections.length > 1 && (
          <PanelSection title="Move">
            <TextField
              select
              fullWidth
              size="small"
              label="Section"
              value={section}
              onChange={(e) => {
                const to = Number(e.target.value);
                if (to !== section) moveTop(section, path[0], to, draft.sections[to].members.length);
              }}
            >
              {draft.sections.map((s, i) => (
                <MenuItem key={i} value={i}>
                  {s.title || 'Section ' + (i + 1)}
                </MenuItem>
              ))}
            </TextField>
          </PanelSection>
        )}
      </>
    );
  };

  let panel: React.ReactNode = null;
  let panelTitle = '';
  if (selection?.kind === 'type') {
    panelTitle = 'Edit Type';
    panel = (
      <PanelSection title="Basic Properties">
        <TextField
          fullWidth
          size="small"
          label="Content type"
          value={draft.id}
          disabled={!isNew || !canEdit}
          onChange={(e) => {
            const id = e.target.value;
            update({ id, objectType: id.startsWith('/component/') ? 'component' : 'page' });
          }}
          helperText="/page/name or /component/name"
        />
        <TextField fullWidth size="small" label="Label" value={draft.label} disabled={!canEdit} onChange={(e) => update({ label: e.target.value })} />
        <TextField fullWidth size="small" multiline minRows={2} label="Description" value={draft.description} disabled={!canEdit} onChange={(e) => update({ description: e.target.value })} />
        <TextField fullWidth size="small" label="Display template" value={draft.displayTemplate} disabled={!canEdit} onChange={(e) => update({ displayTemplate: e.target.value })} />
        <FormControlLabel control={<Checkbox checked={draft.previewable !== false} disabled={!canEdit} onChange={(e) => update({ previewable: e.target.checked })} />} label="Previewable" />
        <FormControlLabel control={<Checkbox checked={!!draft.quickCreate} disabled={!canEdit} onChange={(e) => update({ quickCreate: e.target.checked })} />} label="Quick create" />
        {draft.quickCreate && (
          <TextField fullWidth size="small" label="Quick create path" value={draft.quickCreatePath} disabled={!canEdit} onChange={(e) => update({ quickCreatePath: e.target.value })} />
        )}
      </PanelSection>
    );
  } else if (selection?.kind === 'section' && draft.sections[selection.section]) {
    const si = selection.section;
    const s = draft.sections[si];
    panelTitle = 'Edit Section';
    panel = (
      <PanelSection title="Basic Properties">
        <TextField fullWidth size="small" label="Title" value={s.title} disabled={!canEdit} onChange={(e) => changeSection(si, { title: e.target.value })} />
        <TextField fullWidth size="small" multiline minRows={3} label="Description" value={s.description ?? ''} disabled={!canEdit} onChange={(e) => changeSection(si, { description: e.target.value })} />
        <FormControlLabel
          control={
            <Checkbox
              checked={s.defaultOpen ?? si === 0}
              disabled={!canEdit}
              onChange={(e) => {
                changeSection(si, { defaultOpen: e.target.checked });
                setExpanded((x) => ({ ...x, [si]: e.target.checked }));
              }}
            />
          }
          label="Expand by default"
        />
        <Typography variant="body2" color="text.secondary" sx={{ mt: '-12px !important' }}>
          Show this section expanded when the content type is displayed in the content form.
        </Typography>
        {canEdit && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" disabled={si === 0} onClick={() => reorderSections(si, si - 1)}>
              Move section up
            </Button>
            <Button size="small" disabled={si === draft.sections.length - 1} onClick={() => reorderSections(si, si + 1)}>
              Move section down
            </Button>
          </Box>
        )}
      </PanelSection>
    );
  } else if (selection?.kind === 'field') {
    const m = getMember(selection.section, selection.path);
    if (m) {
      panelTitle = 'Edit Field';
      panel = renderFieldPanel(selection.section, selection.path, m);
    }
  }

  const allTop = new Set<string>();
  (draft.sections ?? []).forEach((s) => (s.members ?? []).forEach((m) => allTop.add(nameOf(m))));
  const narrow = width < 760;

  const panelContent = panel ? (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, bgcolor: 'background.default' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, px: 2.5, gap: 1 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6">{panelTitle}</Typography>
          {selection && selection.kind !== 'type' && (
            <Typography variant="body2" color="text.secondary" noWrap>
              {draft.sections[selection.section]?.title}
              {selection.kind === 'field'
                ? selection.path
                    .map((_, i) => {
                      const m = getMember(selection.section, selection.path.slice(0, i + 1));
                      return m ? ' › ' + (fieldOf(m)?.label || m.ref) : '';
                    })
                    .join('')
                : ''}
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {canEdit && selection && selection.kind !== 'type' && (
            <>
              <Tooltip title={selection.kind === 'section' ? 'Remove section' : 'Remove field'}>
                <span>
                  <IconButton
                    aria-label={selection.kind === 'section' ? 'Remove section' : 'Remove field'}
                    disabled={selection.kind === 'section' && draft.sections.length <= 1}
                    onClick={(e) => setDeleteMenu(e.currentTarget)}
                  >
                    <Icon>
                      <DeleteRoundedIcon />
                    </Icon>
                  </IconButton>
                </span>
              </Tooltip>
              <Menu anchorEl={deleteMenu} open={!!deleteMenu} onClose={() => setDeleteMenu(null)}>
                <Box sx={{ px: 2, py: 1, maxWidth: 280 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    Remove {selection.kind === 'section' ? 'this section and its field placements' : 'this field placement'} from this type? The library fields remain.
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <Button size="small" onClick={() => setDeleteMenu(null)}>
                      Cancel
                    </Button>
                    <Button size="small" color="error" onClick={removeSelected}>
                      Remove
                    </Button>
                  </Box>
                </Box>
              </Menu>
              <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
            </>
          )}
          <Button variant="outlined" onClick={() => setSelection(null)}>
            Done
          </Button>
        </Box>
      </Box>
      <Box sx={{ overflow: 'auto', flex: 1, px: 2.5, pb: 2 }}>{panel}</Box>
    </Box>
  ) : null;

  const query = search.trim().toLowerCase();
  const pickerFields = model.fields
    .filter((f) => !controlFilter || f.control === controlFilter)
    .filter((f) => !query || [f.id, baseId(f), f.label, f.description, getControlSpec(f.control).label].join(' ').toLowerCase().indexOf(query) >= 0)
    .slice()
    .sort((a, b) => (a.label || a.id).localeCompare(b.label || b.id));
  const libraryControls = Array.from(new Set(model.fields.map((f) => f.control))).sort((a, b) => getControlSpec(a).label.localeCompare(getControlSpec(b).label));

  const rawTypeIcon = (window as any).craftercms?.components?.ItemTypeIcon;
  const ItemTypeIcon = (() => {
    const c = rawTypeIcon?.default ?? rawTypeIcon;
    return typeof c === 'function' || (typeof c === 'object' && c !== null && '$typeof' in c) ? c : null;
  })();

  return (
    <Box ref={container} sx={{ display: 'flex', flex: 1, minHeight: 0, bgcolor: 'background.default', position: 'relative' }}>
      <Box sx={{ flex: 1, minWidth: 0, overflow: 'auto', py: 2, px: { xs: 2, md: 3 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'flex-start' }}>
            <Box sx={{ width: { xs: 72, md: 120 }, height: { xs: 72, md: 100 }, flexShrink: 0, borderRadius: 1, bgcolor: 'action.hover', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'info.main', '& svg': { fontSize: 48 } }}>
              {ItemTypeIcon ? (
                <React.Suspense fallback={null}>
                  <Icon><ArticleRoundedIcon fontSize="inherit" /></Icon>
                </React.Suspense>
              ) : (
                <Icon>
                  <ArticleRoundedIcon fontSize="inherit" />
                </Icon>
              )}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" color="text.secondary">
                {draft.id}
              </Typography>
              <Typography variant="h6" component="h2">
                {draft.label || (isNew ? 'New Content Type' : draft.id)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                {draft.description || '(no description)'}
              </Typography>
              <Button size="small" onClick={() => setSelection({ kind: 'type' })}>
                Properties
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box>
              {canEdit && (
                <Button
                  startIcon={
                    <Icon>
                      <AddRoundedIcon />
                    </Icon>
                  }
                  onClick={() => {
                    const index = draft.sections.length;
                    update({ sections: [...draft.sections, { title: 'Section ' + (index + 1), description: '', members: [] }] });
                    setExpanded((e) => ({ ...e, [index]: true }));
                    setSelection({ kind: 'section', section: index });
                  }}
                >
                  Add Section
                </Button>
              )}
            </Box>
            <Box>
              <Tooltip title="Expand All">
                <IconButton
                  aria-label="Expand All"
                  onClick={() => {
                    const next: Record<number, boolean> = {};
                    draft.sections.forEach((_, i) => (next[i] = true));
                    setExpanded(next);
                  }}
                >
                  <Icon>
                    <UnfoldMoreRoundedIcon />
                  </Icon>
                </IconButton>
              </Tooltip>
              <Tooltip title="Collapse All">
                <IconButton
                  aria-label="Collapse All"
                  onClick={() => {
                    const next: Record<number, boolean> = {};
                    draft.sections.forEach((_, i) => (next[i] = false));
                    setExpanded(next);
                  }}
                >
                  <Icon>
                    <UnfoldLessRoundedIcon />
                  </Icon>
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {draft.sections.map((s, si) => (
            <Accordion
              key={si}
              disableGutters
              expanded={isExpanded(si)}
              onChange={(_, value) => setExpanded((e) => ({ ...e, [si]: value }))}
              sx={{
                position: 'relative',
                mb: 1,
                '&:before': { display: 'none' },
                outline: dropHint === 'section-' + si ? '2px dashed' : selection?.kind === 'section' && selection.section === si ? '1px solid' : undefined,
                outlineColor: 'primary.main',
                outlineOffset: -1
              }}
              {...dropProps(si, null, s.members.length, 'section-' + si)}
            >
              <AccordionSummary
                expandIcon={
                  <Icon>
                    <ExpandMoreRoundedIcon />
                  </Icon>
                }
                sx={{ pl: 2 }}
              >
                <Box sx={{ pr: 8, minWidth: 0 }}>
                  <Typography>{s.title || 'Untitled section'}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary">
                      {s.description}
                    </Typography>
                  )}
                </Box>
              </AccordionSummary>
              <Box sx={{ position: 'absolute', top: 10, right: 48, zIndex: 1 }}>
                <Button size="small" onClick={() => setSelection({ kind: 'section', section: si })}>
                  Edit
                </Button>
              </Box>
              <AccordionDetails>
                {si === 0 && !allTop.has('file-name') && systemRow(draft.objectType === 'page' ? 'Page URL' : 'Component ID', 'file-name', false, 'File Name')}
                {si === 0 && !allTop.has('internal-name') && systemRow('Internal Name', 'internal-name', true, 'Input')}
                {s.members.map((m, mi) => renderMember(m, si, [mi]))}
                {s.members.length === 0 && si !== 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ py: 1 }}>
                    No fields in this section.
                  </Typography>
                )}
                {canEdit && <Button onClick={() => openPicker(si)}>Add Field</Button>}
              </AccordionDetails>
            </Accordion>
          ))}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>{props.children}</Box>
        </Box>
      </Box>

      {panel && !narrow && (
        <Box sx={{ width: width >= 1200 ? '45%' : '48%', maxWidth: 620, flexShrink: 0, borderLeft: 1, borderColor: 'divider', minHeight: 0 }}>{panelContent}</Box>
      )}
      {panel && narrow && (
        <Dialog open onClose={() => setSelection(null)} maxWidth="md" fullWidth PaperProps={{ sx: { height: '80vh' } }}>
          {panelContent}
        </Dialog>
      )}

      <Dialog open={!!picker} onClose={() => setPicker(null)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ flexGrow: 1 }}>Add Field from Library</Box>
          {canEdit && picker && (
            <Button
              variant="outlined"
              startIcon={
                <Icon>
                  <AddRoundedIcon />
                </Icon>
              }
              onClick={() => {
                const target = picker;
                setPicker(null);
                props.onNewField((f) => insert(target, f));
              }}
            >
              New field
            </Button>
          )}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 1, pt: 1, mb: 2 }}>
            <TextField autoFocus fullWidth size="small" label="Search library fields" value={search} onChange={(e) => setSearch(e.target.value)} />
            <TextField
              select
              size="small"
              label="Control"
              value={controlFilter}
              onChange={(e) => setControlFilter(e.target.value)}
              sx={{ minWidth: 190 }}
              InputLabelProps={{ shrink: true }}
              SelectProps={{ displayEmpty: true }}
            >
              <MenuItem value="">All controls</MenuItem>
              {libraryControls.map((c) => (
                <MenuItem key={c} value={c}>
                  {getControlSpec(c).label}
                </MenuItem>
              ))}
            </TextField>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 0.5 }}>
            {picker &&
              pickerFields.map((f) => {
                const reason = blocked(f, picker);
                return (
                  <ListItemButton
                    key={f.id}
                    disabled={!!reason}
                    onClick={() => insert(picker, f)}
                    draggable={!reason}
                    sx={{ borderRadius: 1 }}
                  >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <ControlIcon control={f.control} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <span>
                          {f.label || f.id}
                          {f.required ? ' *' : ''}
                        </span>
                      }
                      secondary={baseId(f) + ' · ' + getControlSpec(f.control).label + (reason ? ' · ' + reason : '')}
                    />
                  </ListItemButton>
                );
              })}
          </Box>
          {pickerFields.length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
              No library fields match. Create a new field to save it to the library and add it here.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPicker(null)}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
