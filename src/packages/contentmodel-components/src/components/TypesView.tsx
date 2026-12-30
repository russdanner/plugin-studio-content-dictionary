/*
 * Content Model Manager - per-type builder.
 * The builder follows Studio 5's content type builder and only adds fields from the shared library.
 */

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { apiGet, apiPost, errorBody, errorMessage, FieldDef, Member, ModelList, PublishStatusResult, SaveResult, TypeDef, xmlIdOf } from './api';
import { DiffView, ErrorBoundary, ImpactSummary } from './common';
import { FieldEditorDialog } from './FieldsView';
import { projectStatusChip } from './PublishView';
import { TypeBuilder } from './TypeBuilder';

function withXmlId(f: FieldDef): FieldDef {
  const unsuffixed = ['file-name', 'auto-filename', 'internal-name', 'disabled', 'page-nav-order', 'forcehttps', 'label'];
  return { ...f, xmlId: unsuffixed.includes(f.control) ? f.id : xmlIdOf(f) };
}

function invalidVariable(members: Member[]): string | null {
  for (const m of members) {
    const ov = m.overrides;
    if (!ov) continue;
    if (ov.xmlId != null && ov.xmlId !== '' && !/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(String(ov.xmlId))) return String(ov.xmlId);
    if (Array.isArray(ov.members)) {
      const nested = invalidVariable(ov.members);
      if (nested !== null) return nested;
    }
  }
  return null;
}

function emptyType(): TypeDef {
  return {
    id: '/page/',
    label: '',
    description: '',
    objectType: 'page',
    previewable: true,
    displayTemplate: '',
    quickCreate: false,
    quickCreatePath: '',
    mergeStrategy: 'inherit-levels',
    sections: [{ title: 'Content', description: '', members: [] }]
  };
}

export function TypesView(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  openTypeId?: string | null;
}) {
  const { siteId, model, canEdit } = props;
  const [selected, setSelected] = React.useState<string | null>(props.openTypeId ?? model.types[0]?.id ?? null);
  const [draft, setDraft] = React.useState<TypeDef | null>(null);
  const [isNew, setIsNew] = React.useState(false);
  const [editingField, setEditingField] = React.useState<FieldDef | null>(null);
  const [localFields, setLocalFields] = React.useState<Record<string, FieldDef>>({});
  const insertAfterCreate = React.useRef<((f: FieldDef) => void) | null>(null);
  const preserveDraft = React.useRef<{ key: string | null } | null>(null);
  const loadedKey = React.useRef<string | null | undefined>(undefined);
  const [impact, setImpact] = React.useState<SaveResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [newField, setNewField] = React.useState(false);
  const [xmlPreview, setXmlPreview] = React.useState<string | null>(null);
  const [pubStatus, setPubStatus] = React.useState<PublishStatusResult | null>(null);
  React.useEffect(() => { apiGet<PublishStatusResult>(siteId, { action: 'publish-status' }).subscribe({ next: (r) => setPubStatus(r), error: () => {} }); }, [siteId, model]);

  React.useEffect(() => {
    if (props.openTypeId) {
      setIsNew(false);
      setSelected(props.openTypeId);
    }
  }, [props.openTypeId]);

  React.useEffect(() => {
    if (isNew) return;
    const current = model.types.find((x) => x.id === selected);
    const preserve = preserveDraft.current;
    preserveDraft.current = null;
    if (preserve && preserve.key === selected && loadedKey.current === selected && current) {
      setDraft((d) => (d ? { ...d, version: current.version } : d));
      setImpact(null);
      return;
    }
    loadedKey.current = selected;
    setDraft(current ? JSON.parse(JSON.stringify(current)) : null);
    setImpact(null);
    setError(null);
  }, [selected, model, isNew]);

  React.useEffect(() => {
    setLocalFields({});
  }, [model]);

  const effectiveModel = React.useMemo<ModelList>(() => {
    const local = Object.keys(localFields);
    if (!local.length) return model;
    const existing = new Set(model.fields.map((f) => f.id));
    return {
      ...model,
      fields: [
        ...model.fields.map((f) => localFields[f.id] ?? f),
        ...local.filter((id) => !existing.has(id)).map((id) => localFields[id])
      ]
    };
  }, [model, localFields]);

  const refreshLibrary = (f: FieldDef) => {
    setLocalFields((xs) => ({ ...xs, [f.id]: withXmlId(f) }));
    preserveDraft.current = { key: selected };
    props.reload();
  };

  const update = (patch: Partial<TypeDef>) => {
    setDraft((d) => (d ? { ...d, ...patch } : d));
    setImpact(null);
  };

  const submit = (confirm: boolean) => {
    if (!draft) return;
    setError(null);
    const invalid = invalidVariable(draft.sections.flatMap((s) => s.members));
    if (invalid !== null) {
      setError('Variable name "' + invalid + '" is not a valid XML element name.');
      return;
    }
    apiPost<SaveResult>(siteId, { action: 'save', kind: 'type', item: draft, confirm }).subscribe({
      next: (r) => {
        if (r.saved) {
          const regen = (r.regenerated ?? []).filter((x) => x.written).map((x) => x.typeId);
          const skipped = (r.regenerated ?? []).filter((x) => x.unmanaged).map((x) => x.typeId);
          props.notify(
            `Saved type ${draft.id}${regen.length ? `. Generated ${regen.join(', ')}` : ''}${skipped.length ? `. Left unmanaged ${skipped.join(', ')} unchanged` : ''}`,
            skipped.length ? 'info' : 'success'
          );
          preserveDraft.current = null;
          setIsNew(false);
          setSelected(draft.id);
          setImpact(null);
          props.reload();
        } else {
          setImpact(r);
        }
      },
      error: (e) => {
        const body = errorBody(e);
        if (body && body.impact) setImpact(body as SaveResult);
        setError(errorMessage(e));
      }
    });
  };

  const previewXml = () => {
    if (!draft) return;
    apiGet<any>(siteId, { action: 'generate', type: draft.id }).subscribe({
      next: (r) => setXmlPreview(r.results?.[0]?.xml ?? 'No preview'),
      error: (e) => props.notify(errorMessage(e), 'error')
    });
  };

  const regenerate = () => {
    if (!draft) return;
    apiPost<any>(siteId, { action: 'generate', types: [draft.id] }).subscribe({
      next: (r) => {
        const x = r.results?.[0];
        props.notify(x?.written ? `Generated ${x.path}` : x?.message ?? (x?.unchanged ? 'Already up to date' : 'Not generated'), x?.written ? 'success' : 'info');
        props.reload();
      },
      error: (e) => props.notify(errorMessage(e), 'error')
    });
  };

  const typeIssues = draft ? model.validation.types?.[draft.id]?.issues ?? [] : [];
  const gen = draft ? model.generated?.[draft.id] : undefined;
  return (
    <Box sx={{ display: 'flex', gap: '12px', alignItems: 'stretch', height: 'calc(100vh - 150px)', minHeight: 580 }}>
      <Paper variant="outlined" sx={{ width: 200, flexShrink: 0, overflow: 'auto' }}>
        <Box sx={{ p: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Typography variant="subtitle2" sx={{ flexGrow: 1 }}>
            Types
          </Typography>
          {canEdit && (
            <Button
              size="small"
              onClick={() => {
                setIsNew(true);
                setSelected(null);
                setDraft(emptyType());
                setImpact(null);
              }}
            >
              New
            </Button>
          )}
        </Box>
        <List dense>
          {model.types.map((t) => {
            const ok = model.validation.types?.[t.id]?.ok ?? true;
            const g = model.generated?.[t.id];
            return (
              <ListItemButton
                key={t.id}
                selected={!isNew && t.id === selected}
                onClick={() => {
                  setIsNew(false);
                  setSelected(t.id);
                }}
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>{t.label || t.id}</span>
                      {!ok && <Chip size="small" color="error" label="errors" />}
                      {g && !g.upToDate && <Chip size="small" color="warning" label={g.exists ? 'outdated' : 'not generated'} />}
                    </Box>
                  }
                  secondary={
                    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span>{t.id}</span>
                      {(() => {
                        const st = pubStatus?.types?.find((x) => x.typeId === t.id);
                        if (!st) return null;
                        const m = st.projects.filter((p) => p.kind === 'managed').length;
                        const uList = st.projects.filter((p) => p.kind === 'unmanaged');
                        const sList = st.projects.filter((p) => p.kind === 'source');
                        const d = st.projects.filter((p) => p.state === 'drifted').length;
                        return (
                          <Box component="span" sx={{ display: 'inline-flex', gap: '4px', flexWrap: 'wrap' }}>
                            {sList.length > 0 && (
                              <Tooltip title={'Import source: ' + sList.map((p) => p.siteName || p.siteId).join(', ')}>
                                <Chip size="small" variant="outlined" label="Source" />
                              </Tooltip>
                            )}
                            {m > 0 && <Chip size="small" color="success" variant="outlined" label={`${m} managed`} />}
                            {d > 0 && <Chip size="small" color="error" label={`${d} drifted`} />}
                            {uList.length > 0 && (
                              <Tooltip title={'Unmanaged in: ' + uList.map((p) => p.siteName || p.siteId).join(', ')}>
                                <Chip size="small" color="info" variant="outlined" label={`${uList.length} unmanaged`} />
                              </Tooltip>
                            )}
                          </Box>
                        );
                      })()}
                    </Box>
                  }
                />
              </ListItemButton>
            );
          })}
          {model.types.length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ p: '12px' }}>
              No types yet.
            </Typography>
          )}
        </List>
      </Paper>

      {!draft && (
        <Typography variant="body2" color="text.secondary">
          Select a type or create one.
        </Typography>
      )}

      {draft && (
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0, border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden' }}>
          {/* Toolbar, like the Studio type builder header */}
          <Box sx={{ px: 1.5, py: 1, display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="h5" component="h2" noWrap>
              {isNew ? 'New Content Type' : `Edit Content Type · ${draft.label || draft.id}`}
            </Typography>
            {gen && <Chip size="small" color={gen.upToDate ? 'success' : 'warning'} label={gen.upToDate ? 'Generated and up to date' : gen.exists ? 'Generated file is outdated' : 'Not generated yet'} />}
            <Box sx={{ flexGrow: 1 }} />
            {!isNew && <Button size="small" onClick={previewXml}>View XML</Button>}
            {!isNew && canEdit && <Button size="small" onClick={regenerate}>Regenerate</Button>}
            {canEdit && !impact && (
              <Button variant="contained" size="small" onClick={() => submit(false)}>
                Save
              </Button>
            )}
            {canEdit && impact && !(impact.newErrors && impact.newErrors.length) && (
              <Button variant="contained" size="small" onClick={() => submit(true)}>
                Confirm save
              </Button>
            )}
          </Box>

<ErrorBoundary key={isNew ? 'new' : selected ?? ''} name="Content Type Builder">
          <TypeBuilder
            key={isNew ? 'new' : selected ?? ''}
            draft={draft}
            model={effectiveModel}
            canEdit={canEdit}
            isNew={isNew}
            update={update}
            onNewField={(insert) => {
              insertAfterCreate.current = insert;
              setEditingField(null);
              setNewField(true);
            }}
            onEditField={(f) => setEditingField(f)}
          >
              {typeIssues.length > 0 &&
                typeIssues.map((i, k) => (
                  <Alert key={k} severity={i.level === 'error' ? 'error' : 'warning'}>
                    {i.message}
                    {i.paths && i.paths.length > 1 && (
                      <Box component="ul" sx={{ m: 0, pl: '18px' }}>
                        {i.paths.map((p, x) => (
                          <li key={x}>{p.join(' › ')}</li>
                        ))}
                      </Box>
                    )}
                  </Alert>
                ))}
              {error && <Alert severity="error">{error}</Alert>}
              {impact && <ImpactSummary result={impact} />}
              {!isNew && (() => {
                const st = pubStatus?.types?.find((x) => x.typeId === draft.id);
                const rows = (st?.projects ?? []).filter((p) => p.kind !== 'absent');
                return (
                  <Paper variant="outlined" sx={{ p: 2, mt: 1 }}>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Where published
                    </Typography>
                    {rows.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        Not present in any other accessible project.
                      </Typography>
                    ) : (
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Project</TableCell>
                            <TableCell>Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {rows.map((p) => (
                            <TableRow key={p.siteId}>
                              <TableCell>
                                {p.siteName || p.siteId}{' '}
                                <Typography component="span" variant="caption" color="text.secondary">
                                  ({p.siteId})
                                </Typography>
                              </TableCell>
                              <TableCell>
                                {projectStatusChip(p)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </Paper>
                );
              })()}
          </TypeBuilder>
          </ErrorBoundary>
        </Box>
      )}

      {editingField && (
        <FieldEditorDialog
          siteId={siteId}
          model={effectiveModel}
          field={editingField}
          isNew={false}
          canEdit={canEdit}
          onClose={() => setEditingField(null)}
          onSaved={(f) => {
            setEditingField(null);
            refreshLibrary(f);
            props.notify('Saved library field ' + f.id, 'success');
          }}
        />
      )}

      {newField && (
        <FieldEditorDialog
          siteId={siteId}
          model={model}
          field={null}
          isNew
          canEdit={canEdit}
          onClose={() => {
              insertAfterCreate.current = null;
              setNewField(false);
            }}
          onSaved={(f) => {
            setNewField(false);
            const created = withXmlId(f);
            refreshLibrary(created);
            const insert = insertAfterCreate.current;
            insertAfterCreate.current = null;
            if (insert) insert(created);
            props.notify('Created field ' + f.id + ' in the library', 'success');
          }}
        />
      )}
            {xmlPreview !== null && (
        <Dialog open onClose={() => setXmlPreview(null)} maxWidth="md" fullWidth>
          <DialogTitle>Generated form-definition.xml</DialogTitle>
          <DialogContent dividers>
            <DiffView lines={xmlPreview.split('\n').map((text) => ({ op: ' ', text }))} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setXmlPreview(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}

export default TypesView;
