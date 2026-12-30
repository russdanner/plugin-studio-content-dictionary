/*
 * Content Model Manager - fragment editor. Fragments hold fields and other fragments.
 */

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { apiPost, errorBody, errorMessage, FragmentDef, ModelList, SaveResult } from './api';
import { ImpactSummary, MemberListEditor } from './common';

export function FragmentsView(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  openFragmentId?: string | null;
}) {
  const { siteId, model, canEdit } = props;
  const [selected, setSelected] = React.useState<string | null>(props.openFragmentId ?? model.fragments[0]?.id ?? null);
  const [draft, setDraft] = React.useState<FragmentDef | null>(null);
  const [isNew, setIsNew] = React.useState(false);
  const [impact, setImpact] = React.useState<SaveResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (props.openFragmentId) setSelected(props.openFragmentId);
  }, [props.openFragmentId]);

  React.useEffect(() => {
    if (isNew) return;
    const f = model.fragments.find((x) => x.id === selected);
    setDraft(f ? JSON.parse(JSON.stringify(f)) : null);
    setImpact(null);
    setError(null);
  }, [selected, model, isNew]);

  const startNew = () => {
    setIsNew(true);
    setSelected(null);
    setDraft({ id: '', label: '', description: '', members: [] });
    setImpact(null);
    setError(null);
  };

  const submit = (confirm: boolean) => {
    if (!draft) return;
    setError(null);
    apiPost<SaveResult>(siteId, { action: 'save', kind: 'fragment', item: draft, confirm }).subscribe({
      next: (r) => {
        if (r.saved) {
          const regen = (r.regenerated ?? []).filter((x) => x.written).map((x) => x.typeId);
          props.notify(`Saved fragment ${draft.id}${regen.length ? `. Regenerated ${regen.join(', ')}` : ''}`, 'success');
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

  const remove = () => {
    if (!draft || isNew) return;
    if (!window.confirm(`Delete fragment ${draft.id}? This only affects this project.`)) return;
    apiPost<any>(siteId, { action: 'delete', kind: 'fragment', id: draft.id }).subscribe({
      next: () => {
        props.notify(`Deleted fragment ${draft.id}`, 'success');
        setSelected(null);
        props.reload();
      },
      error: (e) => props.notify(errorMessage(e), 'error')
    });
  };

  const issues = model.validation.issues.filter((i) => draft && (i.message.includes(`'${draft.id}'`) || (i.chain ?? []).includes(draft.id)));

  return (
    <Box sx={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
      <Paper variant="outlined" sx={{ width: 260, flexShrink: 0 }}>
        <Box sx={{ p: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Typography variant="subtitle2" sx={{ flexGrow: 1 }}>
            Fragments
          </Typography>
          {canEdit && (
            <Button size="small" onClick={startNew}>
              New
            </Button>
          )}
        </Box>
        <List dense>
          {model.fragments.map((f) => (
            <ListItemButton
              key={f.id}
              selected={!isNew && f.id === selected}
              onClick={() => {
                setIsNew(false);
                setSelected(f.id);
              }}
            >
              <ListItemText primary={f.label || f.id} secondary={`${f.id} · ${(f.members ?? []).length} member(s)`} />
            </ListItemButton>
          ))}
          {model.fragments.length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ p: '12px' }}>
              No fragments yet.
            </Typography>
          )}
        </List>
      </Paper>
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {!draft && (
          <Typography variant="body2" color="text.secondary">
            Select a fragment or create one.
          </Typography>
        )}
        {draft && (
          <>
            <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                label="Fragment ID"
                value={draft.id}
                disabled={!isNew || !canEdit}
                onChange={(e) => setDraft({ ...draft, id: e.target.value })}
                sx={{ flex: '1 1 200px' }}
              />
              <TextField size="small" label="Label" value={draft.label} disabled={!canEdit} onChange={(e) => setDraft({ ...draft, label: e.target.value })} sx={{ flex: '1 1 200px' }} />
              <TextField
                size="small"
                label="Description"
                value={draft.description}
                disabled={!canEdit}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                sx={{ flex: '2 1 260px' }}
              />
            </Box>
            <Typography variant="subtitle2">Members (fields and fragments, in order)</Typography>
            <MemberListEditor
              members={draft.members ?? []}
              fields={model.fields}
              fragments={model.fragments}
              excludeFragments={draft.id ? [draft.id] : []}
              disabled={!canEdit}
              onChange={(members) => {
                setDraft({ ...draft, members });
                setImpact(null);
              }}
            />
            {issues.length > 0 &&
              issues.map((i, k) => (
                <Alert key={k} severity={i.level === 'error' ? 'error' : 'warning'}>
                  {i.message}
                </Alert>
              ))}
            {error && <Alert severity="error">{error}</Alert>}
            {impact && <ImpactSummary result={impact} />}
            {canEdit && (
              <Box sx={{ display: 'flex', gap: '8px' }}>
                {!impact && (
                  <Button variant="contained" disabled={!draft.id} onClick={() => submit(false)}>
                    Review impact
                  </Button>
                )}
                {impact && !(impact.newErrors && impact.newErrors.length) && (
                  <Button variant="contained" onClick={() => submit(true)}>
                    Save and regenerate
                  </Button>
                )}
                {!isNew && (
                  <Button color="error" onClick={remove}>
                    Delete
                  </Button>
                )}
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
}

export default FragmentsView;
