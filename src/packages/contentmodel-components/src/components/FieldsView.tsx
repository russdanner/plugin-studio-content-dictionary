/*
 * Content Model Manager - field library: list, search, create, edit, where-used.
 */

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import ListSubheader from '@mui/material/ListSubheader';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Link from '@mui/material/Link';
import Tooltip from '@mui/material/Tooltip';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import {
  apiGet,
  apiPost,
  emptyField,
  errorBody,
  errorMessage,
  FieldDef,
  ModelList,
  SaveResult,
  xmlIdOf
, FieldUsageEntry, FieldUsageResult } from './api';
import { FRAGMENTS_ENABLED } from './api';
import { Icon, ImpactSummary, MemberListEditor } from './common';
import PropertiesPanel from './PropertiesPanel';
import { getPropertyDescriptors } from './propertyDescriptors';
import {
  CONTROL_CATEGORIES,
  defaultPrimitiveForControl,
  getControlSpec,
  PRIMITIVE_LABELS,
  primitiveLabel,
  STUDIO_CONTROLS
} from './controls';

export interface FieldsViewProps {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  createSignal?: number;
  onCreated?(field: FieldDef): void;
  onOpenType?(typeId: string): void;
}

export interface FieldUsage {
  typeId: string;
  label: string;
  via: string[];
}

/** Types that use a field, directly or through fragments and repeat groups (via lists the fragment/repeat labels). */
export function fieldUsage(model: ModelList, fieldId: string): FieldUsage[] {
  const fields = new Map((model.fields ?? []).map((f) => [f.id, f]));
  const fragments = new Map((model.fragments ?? []).map((f) => [f.id, f]));
  const found = new Map<string, FieldUsage>();
  const walk = (members: { kind: string; ref: string }[] | undefined, typeId: string, typeLabel: string, via: string[], stack: Set<string>) => {
    (members ?? []).forEach((m) => {
      if (m.kind === 'fragment') {
        const fr = fragments.get(m.ref);
        if (!fr || stack.has('fr:' + fr.id)) return;
        const next = new Set(stack);
        next.add('fr:' + fr.id);
        walk(fr.members, typeId, typeLabel, via.concat('via ' + (fr.label || fr.id)), next);
      } else {
        if (m.ref === fieldId) {
          const key = typeId + '|' + via.join('>');
          if (!found.has(key)) found.set(key, { typeId, label: typeLabel, via });
        }
        const f = fields.get(m.ref);
        if (f && f.control === 'repeat' && !stack.has('rp:' + f.id)) {
          const next = new Set(stack);
          next.add('rp:' + f.id);
          walk(f.members, typeId, typeLabel, via.concat('via ' + (f.label || f.id)), next);
        }
      }
    });
  };
  (model.types ?? []).forEach((t) => {
    (t.sections ?? []).forEach((sec) => walk(sec.members, t.id, t.label || t.id, [], new Set()));
  });
  const list = Array.from(found.values());
  // one entry per type; prefer the direct use, otherwise keep the via labels
  const byType = new Map<string, FieldUsage>();
  list.forEach((u) => {
    const prev = byType.get(u.typeId);
    if (!prev || (prev.via.length > 0 && u.via.length === 0)) byType.set(u.typeId, u);
    else if (prev.via.length > 0 && u.via.length > 0 && !prev.via.includes(u.via.join(' '))) {
      byType.set(u.typeId, { ...prev, via: prev.via.concat(u.via.filter((v) => !prev.via.includes(v))) });
    }
  });
  return Array.from(byType.values()).sort((a, b) => a.label.localeCompare(b.label));
}

export function postfixOf(f: FieldDef): string {
  const xml = f.xmlId || xmlIdOf(f);
  return xml.startsWith(f.id) ? xml.slice(f.id.length) : '';
}

function UsedInList(props: { usage: FieldUsage[]; onOpenType?(typeId: string): void; dense?: boolean }) {
  if (props.usage.length === 0) {
    return (
      <Typography variant="caption" color="text.secondary">
        Not used
      </Typography>
    );
  }
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', maxWidth: 520 }}>
      {props.usage.map((u) => (
        <Tooltip key={u.typeId} title={u.typeId}>
          <Box component="span" sx={{ display: 'inline-flex', alignItems: 'baseline', gap: '4px', whiteSpace: 'nowrap' }}>
            <Link
              component="button"
              type="button"
              variant="body2"
              underline="hover"
              onClick={(e) => {
                e.stopPropagation();
                props.onOpenType?.(u.typeId);
              }}
            >
              {u.label}
            </Link>
            {u.via.length > 0 && (
              <Typography component="span" variant="caption" color="text.secondary">
                {u.via.join(', ')}
              </Typography>
            )}
          </Box>
        </Tooltip>
      ))}
    </Box>
  );
}

export function FieldEditorDialog(props: {
  siteId: string;
  model: ModelList;
  field: FieldDef | null;
  isNew: boolean;
  canEdit: boolean;
  onClose(): void;
  onSaved(field: FieldDef, result: SaveResult): void;
  onOpenType?(typeId: string): void;
}) {
  const { siteId, model, isNew, canEdit } = props;
  const [draft, setDraft] = React.useState<FieldDef>(props.field ?? emptyField());
  const [impact, setImpact] = React.useState<SaveResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    setDraft(props.field ? JSON.parse(JSON.stringify(props.field)) : emptyField());
    setImpact(null);
    setError(null);
  }, [props.field, props.isNew]);

  const spec = getControlSpec(draft.control);

  const set = (patch: Partial<FieldDef>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setImpact(null);
  };

  const handleControlChange = (nextControl: string) => {
    const nextSpec = getControlSpec(nextControl);
    const descriptors = getPropertyDescriptors(nextControl);
    const nextPrimitive = nextSpec.primitives.includes(draft.primitive)
      ? draft.primitive
      : defaultPrimitiveForControl(nextControl);
    const nextProps: Record<string, string | number | boolean> = {};
    for (const prop of descriptors.properties) {
      if (prop.defaultValue !== undefined && prop.defaultValue !== '') {
        nextProps[prop.key] = prop.defaultValue;
      }
    }
    const nextConstraints: Record<string, string | number | boolean> = {};
    for (const con of descriptors.constraints) {
      if (con.defaultValue !== undefined && con.defaultValue !== '') {
        nextConstraints[con.key] = con.defaultValue;
      }
    }
    set({
      control: nextControl,
      primitive: nextPrimitive,
      properties: nextProps,
      constraints: nextConstraints,
      required: nextSpec.supportsRequired ? draft.required : false
    });
  };

  const submit = (confirm: boolean) => {
    setBusy(true);
    setError(null);
    apiPost<SaveResult>(siteId, { action: 'save', kind: 'field', item: draft, confirm }).subscribe({
      next: (r) => {
        setBusy(false);
        if (r.saved) {
          props.onSaved(draft, r);
        } else {
          setImpact(r);
        }
      },
      error: (e) => {
        setBusy(false);
        const body = errorBody(e);
        if (body && body.impact) setImpact(body as SaveResult);
        setError(errorMessage(e));
      }
    });
  };

  const knownTypeIds = (model.types ?? []).map((t) => t.id);

  return (
    <Dialog open onClose={props.onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: '8px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <Typography variant="h6" component="span">
            {isNew ? 'New Field' : 'Edit Field: ' + (draft.label || draft.id)}
          </Typography>
          <Chip size="small" color="primary" variant="outlined" label={spec.label} />
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        {!isNew && props.field && (
          <Box sx={{ mb: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }} data-testid="field-used-in">
            <Typography variant="subtitle2">Used in</Typography>
            <UsedInList
              usage={fieldUsage(model, props.field.id)}
              onOpenType={
                props.onOpenType
                  ? (id) => {
                      props.onClose();
                      props.onOpenType?.(id);
                    }
                  : undefined
              }
            />
          </Box>
        )}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px', pt: '4px' }}>
          {error && <Alert severity="error">{error}</Alert>}

          <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Typography variant="subtitle2" color="text.secondary">
              Control & Identity
            </Typography>
            <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <TextField
                select
                size="small"
                label="Control"
                value={draft.control}
                disabled={!canEdit}
                onChange={(e) => handleControlChange(e.target.value)}
                helperText={spec.description}
                sx={{ flex: '1 1 280px' }}
              >
                {CONTROL_CATEGORIES.flatMap((cat) => [
                  <ListSubheader key={'cat-' + cat}>{cat}</ListSubheader>,
                  ...STUDIO_CONTROLS.filter((c) => c.category === cat).map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.label}
                    </MenuItem>
                  ))
                ])}
              </TextField>

              {spec.primitives.length > 1 && (
                <TextField
                  select
                  size="small"
                  label="Data Type"
                  value={draft.primitive}
                  disabled={!canEdit || !isNew}
                  onChange={(e) => {
                    const nextPrim = e.target.value;
                    if (draft.control === 'input') {
                      set({
                        primitive: nextPrim,
                        properties: { ...(draft.properties ?? {}), tokenize: nextPrim === 'text' }
                      });
                    } else {
                      set({ primitive: nextPrim });
                    }
                  }}
                  helperText={PRIMITIVE_LABELS[draft.primitive]?.hint}
                  sx={{ flex: '1 1 220px' }}
                >
                  {spec.primitives.map((pid) => (
                    <MenuItem key={pid} value={pid}>
                      {primitiveLabel(pid)}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                label="Field ID"
                placeholder="e.g. title"
                value={draft.id}
                disabled={!isNew || !canEdit}
                onChange={(e) => set({ id: e.target.value })}
                helperText={isNew ? 'Plain identifier (letters, digits, hyphens, underscores)' : 'Field IDs cannot be renamed'}
                sx={{ flex: '1 1 240px' }}
              />
              <TextField
                size="small"
                label="Label"
                placeholder="e.g. Title"
                value={draft.label}
                disabled={!canEdit}
                onChange={(e) => set({ label: e.target.value })}
                sx={{ flex: '1 1 260px' }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                label="Description"
                value={draft.description}
                disabled={!canEdit}
                onChange={(e) => set({ description: e.target.value })}
                sx={{ flex: '1 1 240px' }}
              />
              <TextField
                size="small"
                label="Default Value"
                value={draft.defaultValue}
                disabled={!canEdit}
                onChange={(e) => set({ defaultValue: e.target.value })}
                sx={{ flex: '1 1 200px' }}
              />
            </Box>

            <TextField
              size="small"
              label="Help Text"
              value={draft.help}
              disabled={!canEdit}
              multiline
              minRows={2}
              onChange={(e) => set({ help: e.target.value })}
            />
          </Paper>

          {spec.hasOptions && (
            <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Static Options
                </Typography>
                {canEdit && (
                  <Button
                    size="small"
                    onClick={() => set({ options: [...(draft.options ?? []), { key: '', value: '' }] })}
                  >
                    Add option
                  </Button>
                )}
              </Box>
              {(draft.options ?? []).length === 0 && (
                <Typography variant="body2" color="text.secondary">
                  No static options yet. Add key/label pairs or specify an existing Data Source below.
                </Typography>
              )}
              {(draft.options ?? []).map((opt, idx) => (
                <Box key={idx} sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <TextField
                    size="small"
                    label="Value"
                    value={opt.key}
                    disabled={!canEdit}
                    onChange={(e) => {
                      const next = [...(draft.options ?? [])];
                      next[idx] = { ...opt, key: e.target.value };
                      set({ options: next });
                    }}
                    sx={{ flex: 1 }}
                  />
                  <TextField
                    size="small"
                    label="Label"
                    value={opt.value}
                    disabled={!canEdit}
                    onChange={(e) => {
                      const next = [...(draft.options ?? [])];
                      next[idx] = { ...opt, value: e.target.value };
                      set({ options: next });
                    }}
                    sx={{ flex: 1 }}
                  />
                  {canEdit && (
                    <IconButton
                      size="small"
                      aria-label="Remove option"
                      onClick={() => set({ options: (draft.options ?? []).filter((_, i) => i !== idx) })}
                    >
                      <Icon>
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </Icon>
                    </IconButton>
                  )}
                </Box>
              ))}
            </Paper>
          )}

          {spec.hasNodeSelectorConfig && (
            <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Allowed Content Types & Storage
              </Typography>
              <TextField
                size="small"
                label="Allowed Content Types (comma-separated)"
                value={(draft.allowedTypes ?? []).join(', ')}
                disabled={!canEdit}
                onChange={(e) =>
                  set({
                    allowedTypes: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  })
                }
                helperText="e.g. /component/card, /page/article"
              />
              {knownTypeIds.length > 0 && canEdit && (
                <Box sx={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {knownTypeIds.map((tid) => {
                    const active = (draft.allowedTypes ?? []).includes(tid);
                    return (
                      <Chip
                        key={tid}
                        size="small"
                        label={tid}
                        color={active ? 'primary' : 'default'}
                        variant={active ? 'filled' : 'outlined'}
                        onClick={() => {
                          const cur = draft.allowedTypes ?? [];
                          set({ allowedTypes: active ? cur.filter((x) => x !== tid) : [...cur, tid] });
                        }}
                      />
                    );
                  })}
                </Box>
              )}
              <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <TextField
                  select
                  size="small"
                  label="Item Storage Mode"
                  value={draft.itemMode || 'shared'}
                  disabled={!canEdit}
                  onChange={(e) => set({ itemMode: e.target.value })}
                  sx={{ width: 220 }}
                >
                  <MenuItem value="shared">Shared components / pages</MenuItem>
                  <MenuItem value="embedded">Embedded items</MenuItem>
                </TextField>
                {draft.itemMode !== 'embedded' && (
                  <TextField
                    size="small"
                    label="Repository Path"
                    value={draft.repoPath}
                    disabled={!canEdit}
                    onChange={(e) => set({ repoPath: e.target.value })}
                    placeholder="/site/components"
                    sx={{ flex: 1, minWidth: 220 }}
                  />
                )}
              </Box>
            </Paper>
          )}

          {spec.hasRepeatMembers && (
            <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                {FRAGMENTS_ENABLED ? 'Repeat Group Members (fields and fragments)' : 'Repeat Group Members'}
              </Typography>
              <MemberListEditor
                members={draft.members ?? []}
                fields={(model.fields ?? []).filter((f) => f.id !== draft.id)}
                fragments={model.fragments ?? []}
                onChange={(members) => set({ members })}
                disabled={!canEdit}
              />
            </Paper>
          )}

              <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <Paper variant="outlined" sx={{ p: '16px', flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Properties
                  </Typography>
                  <Divider />
                  <PropertiesPanel
                    key={draft.control}
                    control={draft.control}
                    value={draft.properties}
                    disabled={!canEdit}
                    onChange={(properties, key, value) => {
                      if (draft.control === 'input' && key === 'tokenize' && value !== undefined) {
                        set({ properties, primitive: value ? 'text' : 'string' });
                      } else {
                        set({ properties });
                      }
                    }}
                  />
                </Paper>

                <Paper variant="outlined" sx={{ p: '16px', flex: '1 1 240px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Constraints
                  </Typography>
                  <Divider />
                  {spec.supportsRequired && (
                    <FormControlLabel
                      sx={{ m: 0, justifyContent: 'space-between', width: '100%' }}
                      labelPlacement="start"
                      control={
                        <Switch
                          size="small"
                          checked={!!draft.required}
                          disabled={!canEdit}
                          onChange={(e) => set({ required: e.target.checked })}
                        />
                      }
                      label={<Typography variant="body2">Required</Typography>}
                    />
                  )}
                  <PropertiesPanel
                    key={draft.control}
                    control={draft.control}
                    kind="constraints"
                    value={draft.constraints}
                    disabled={!canEdit}
                    onChange={(constraints) => set({ constraints })}
                  />
                </Paper>
              </Box>

          {impact && <ImpactSummary result={impact} />}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={props.onClose}>Cancel</Button>
        {canEdit && !impact && (
          <Button variant="contained" disabled={busy} onClick={() => submit(isNew)}>
            {isNew ? 'Save Field' : 'Preview Impact'}
          </Button>
        )}
        {canEdit && impact && (
          <Button
            variant="contained"
            color={impact.newErrors && impact.newErrors.length ? 'error' : 'primary'}
            disabled={busy || !!(impact.newErrors && impact.newErrors.length)}
            onClick={() => submit(true)}
          >
            Save & Regenerate Affected Types
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

const SHOW_WHERE_USED_KEY = 'cm-fields-where-used';

function readBoolPref(key: string, fallback = false): boolean {
  try {
    const v = window.localStorage.getItem(key);
    return v === null ? fallback : v === 'true';
  } catch {
    return fallback;
  }
}

function writeBoolPref(key: string, val: boolean) {
  try {
    window.localStorage.setItem(key, String(val));
  } catch {
    /* ignore */
  }
}

function fieldItemPath(f: FieldDef): string {
  if (f.path) return f.path;
  const slug = f.id.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  return '/site/content-model/fields/' + slug + '.xml';
}

export function openStudioFieldForm(
  siteId: string,
  field: FieldDef,
  onSaveSuccess: (path: string) => void
): boolean {
  const w = window as any;
  const getStore = w.craftercms?.getStore;
  const showContentFormAction = w.craftercms?.utils?.system?.showContentFormAction;
  if (typeof getStore !== 'function' || typeof showContentFormAction !== 'function') {
    return false;
  }
  const path = fieldItemPath(field);
  const store = getStore();
  store.dispatch(
    showContentFormAction({
      site: siteId,
      path,
      authoringBase: '/studio',
      onSaveSuccess: () => onSaveSuccess(path)
    })
  );
  return true;
}

export function FieldsView(props: FieldsViewProps) {
  const { siteId, model, canEdit } = props;
  const [q, setQ] = React.useState('');
  const [editing, setEditing] = React.useState<{ field: FieldDef | null; isNew: boolean } | null>(null);
  const [showWhereUsed, setShowWhereUsed] = React.useState<boolean>(() => readBoolPref(SHOW_WHERE_USED_KEY, false));
  const [typeUsageMap, setTypeUsageMap] = React.useState<Record<string, FieldUsageEntry[]> | null>(null);
  const [loadingUsage, setLoadingUsage] = React.useState(false);

  const lastSignal = React.useRef(props.createSignal ?? 0);
  React.useEffect(() => {
    if ((props.createSignal ?? 0) !== lastSignal.current) {
      lastSignal.current = props.createSignal ?? 0;
      setEditing({ field: null, isNew: true });
    }
  }, [props.createSignal]);

  React.useEffect(() => {
    setTypeUsageMap(null);
  }, [model]);

  // Lazily fetch "Used in" types only when the "Where used" switch is ON
  React.useEffect(() => {
    if (!showWhereUsed || typeUsageMap !== null) return;
    setLoadingUsage(true);
    const sub = apiGet<FieldUsageResult>(siteId, { action: 'field-usage' }).subscribe({
      next: (r) => {
        setTypeUsageMap(r.usage ?? {});
        setLoadingUsage(false);
      },
      error: (e) => {
        setLoadingUsage(false);
        props.notify(errorMessage(e), 'error');
      }
    });
    return () => sub.unsubscribe();
  }, [showWhereUsed, typeUsageMap, siteId]);

  const toggleWhereUsed = (on: boolean) => {
    setShowWhereUsed(on);
    writeBoolPref(SHOW_WHERE_USED_KEY, on);
  };

  const fields = (model.fields ?? []).filter((f) => {
    const s = q.trim().toLowerCase();
    const ctrlLabel = getControlSpec(f.control).label;
    return !s || [f.id, f.label, f.primitive, primitiveLabel(f.primitive), f.control, ctrlLabel].some((v) => (v ?? '').toLowerCase().includes(s));
  });

  const handleFieldSavedInStudio = (f: FieldDef, path: string) => {
    apiPost<any>(siteId, { action: 'regenerate-field', fieldId: f.id, path }).subscribe({
      next: (r) => {
        const regen = (r.regenerated ?? []).filter((x: any) => x.written).map((x: any) => x.typeId);
        props.notify(
          'Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''),
          'success'
        );
        props.reload();
      },
      error: (e) => {
        props.notify('Saved field ' + f.id + ', but regeneration failed: ' + errorMessage(e), 'error');
        props.reload();
      }
    });
  };

  const openFieldForEdit = (f: FieldDef) => {
    const opened = openStudioFieldForm(siteId, f, (path) => handleFieldSavedInStudio(f, path));
    if (!opened) {
      setEditing({ field: f, isNew: false });
    }
  };

  const remove = (f: FieldDef) => {
    if (!window.confirm('Delete field ' + f.id + ' from the library? This only affects this project.')) return;
    apiPost<any>(siteId, { action: 'delete', kind: 'field', id: f.id }).subscribe({
      next: () => {
        props.notify('Deleted field ' + f.id, 'success');
        props.reload();
      },
      error: (e) => props.notify(errorMessage(e), 'error')
    });
  };

  const colSpan = 8 + (showWhereUsed ? 1 : 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <TextField size="small" label="Search fields" value={q} onChange={(e) => setQ(e.target.value)} sx={{ width: 300 }} />
        <FormControlLabel
          control={
            <Switch
              size="small"
              checked={showWhereUsed}
              onChange={(e) => toggleWhereUsed(e.target.checked)}
              inputProps={{ 'aria-label': 'Where used' }}
              data-testid="fields-where-used"
            />
          }
          label={<Typography variant="body2">Where used</Typography>}
        />
        <Box sx={{ flexGrow: 1 }} />
        {canEdit && (
          <Button variant="contained" onClick={() => setEditing({ field: null, isNew: true })}>
            New field
          </Button>
        )}
      </Box>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Field ID</TableCell>
            <TableCell>Label</TableCell>
            <TableCell>Control</TableCell>
            <TableCell>Data Type</TableCell>
            <TableCell>Postfix</TableCell>
            {showWhereUsed && <TableCell>Used in</TableCell>}
            <TableCell>Required</TableCell>
            <TableCell>Version</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fields.map((f) => (
            <TableRow key={f.id} hover sx={{ cursor: 'pointer' }} onClick={() => openFieldForEdit(f)}>
              <TableCell>
                <code>{f.id}</code>
              </TableCell>
              <TableCell>{f.label}</TableCell>
              <TableCell>{getControlSpec(f.control).label}</TableCell>
              <TableCell>{primitiveLabel(f.primitive)}</TableCell>
              <TableCell>
                {postfixOf(f) ? (
                  <Chip size="small" variant="outlined" label={<code>{postfixOf(f)}</code>} sx={{ fontFamily: 'monospace' }} />
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    none
                  </Typography>
                )}
              </TableCell>
              {showWhereUsed && (
                <TableCell>
                  {loadingUsage && typeUsageMap === null ? (
                    <Typography variant="caption" color="text.secondary">Loading…</Typography>
                  ) : (
                    <UsedInList usage={typeUsageMap?.[f.id] ?? []} onOpenType={props.onOpenType} />
                  )}
                </TableCell>
              )}
              <TableCell>{f.required ? 'Yes' : ''}</TableCell>
              <TableCell>{f.version}</TableCell>
              <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                {canEdit && (
                  <IconButton size="small" aria-label={'Delete ' + f.id} onClick={() => remove(f)}>
                    <Icon>
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </Icon>
                  </IconButton>
                )}
              </TableCell>
            </TableRow>
          ))}
          {fields.length === 0 && (
            <TableRow>
              <TableCell colSpan={colSpan}>
                <Typography variant="body2" color="text.secondary">
                  No fields yet. Create the first field in the library.
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {editing && (
        <FieldEditorDialog
          siteId={siteId}
          model={model}
          field={editing.field}
          isNew={editing.isNew}
          onOpenType={props.onOpenType}
          canEdit={canEdit}
          onClose={() => setEditing(null)}
          onSaved={(f, r) => {
            const wasNew = editing.isNew;
            setEditing(null);
            const regen = (r.regenerated ?? []).filter((x) => x.written).map((x) => x.typeId);
            props.notify('Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''), 'success');
            props.reload();
            props.onCreated?.(f);
            if (wasNew) {
              openStudioFieldForm(siteId, f, (path) => handleFieldSavedInStudio(f, path));
            }
          }}
        />
      )}
    </Box>
  );
}

export default FieldsView;
