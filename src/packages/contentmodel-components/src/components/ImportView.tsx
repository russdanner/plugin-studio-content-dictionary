/*
 * Content Model Manager - Import wizard: read content types from another project (read-only),
 * preview field New/Match/Conflict status with side-by-side diffs and rename-on-conflict,
 * discover node-selector type dependencies, and save via the plugin's own save APIs.
 */

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select from '@mui/material/Select';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import {
  apiGet,
  apiPost,
  errorMessage,
  ImportApplyResult,
  ImportFieldPlan,
  ImportPlanResult,
  ModelList,
  SourceSiteInfo,
  SourceTypeSummary
} from './api';
import { IssueList } from './common';
import { getControlSpec } from './controls';

type ConflictResolution = {
  action: 'skip' | 'rename' | 'merge';
  newId: string;
  newLabel: string;
};

type TypeResolution = {
  action: 'create' | 'overwrite' | 'rename' | 'skip';
  targetTypeId: string;
};

export function ImportView(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
}) {
  const { siteId, model, canEdit } = props;
  const [step, setStep] = React.useState(0);
  const [sourceSites, setSourceSites] = React.useState<SourceSiteInfo[]>([]);
  const [sourceSite, setSourceSite] = React.useState('');
  const [sourceTypes, setSourceTypes] = React.useState<SourceTypeSummary[]>([]);
  const [loadingTypes, setLoadingTypes] = React.useState(false);
  const [selectedTypes, setSelectedTypes] = React.useState<string[]>([]);
  const [plan, setPlan] = React.useState<ImportPlanResult | null>(null);
  const [resolutions, setResolutions] = React.useState<Record<string, ConflictResolution>>({});
  const [typeOverrides, setTypeOverrides] = React.useState<Record<string, TypeResolution>>({});
  const [result, setResult] = React.useState<ImportApplyResult | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    apiGet<{ success: boolean; sites: SourceSiteInfo[] }>(siteId, { action: 'source-sites' }).subscribe({
      next: (r) => {
        const list = r.sites ?? [];
        setSourceSites(list);
        if (!sourceSite && list.length > 0) {
          const self = list.find((s) => s.isSelf);
          setSourceSite(self ? self.siteId : list[0].siteId);
        }
      },
      error: (e) => setError(errorMessage(e))
    });
  }, [siteId]);

  React.useEffect(() => {
    if (!sourceSite) {
      setSourceTypes([]);
      return;
    }
    setLoadingTypes(true);
    setSelectedTypes([]);
    setError(null);
    apiGet<{ success: boolean; types: SourceTypeSummary[] }>(siteId, { action: 'source-types', sourceSite }).subscribe({
      next: (r) => {
        setSourceTypes(r.types ?? []);
        setLoadingTypes(false);
      },
      error: (e) => {
        setLoadingTypes(false);
        setError(errorMessage(e));
      }
    });
  }, [siteId, sourceSite]);

  const existingFieldIds = React.useMemo(() => new Set((model.fields ?? []).map((f) => f.id)), [model.fields]);

  const runPreview = (typesToPreview: string[]) => {
    if (!sourceSite || typesToPreview.length === 0) return;
    setBusy(true);
    setError(null);
    apiPost<ImportPlanResult>(siteId, { action: 'import-plan', sourceSite, typeIds: typesToPreview }).subscribe({
      next: (r) => {
        setBusy(false);
        if (!r.success) {
          setError(r.error || 'Preview failed');
          return;
        }
        setPlan(r);
        const initRes: Record<string, ConflictResolution> = {};
        for (const f of r.fields) {
          if (f.status === 'conflict' || f.status === 'merged') {
            initRes[f.id] = { action: f.status === 'merged' ? 'merge' : 'skip', newId: f.id + '_imported', newLabel: (f.proposed.label || f.id) + ' (Imported)' };
          }
        }
        setResolutions(initRes);
        const initTypes: Record<string, TypeResolution> = {};
        for (const t of r.types) {
          if (t.status === 'exists' || t.unmanagedLocalForm) {
            initTypes[t.id] = { action: 'skip', targetTypeId: t.suggestedRenameId };
          } else {
            initTypes[t.id] = { action: 'create', targetTypeId: t.id };
          }
        }
        setTypeOverrides(initTypes);
        setStep(1);
      },
      error: (e) => {
        setBusy(false);
        setError(errorMessage(e));
      }
    });
  };

  const toggleType = (id: string) =>
    setSelectedTypes((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const includeDependency = (depTypeId: string) => {
    const next = selectedTypes.includes(depTypeId) ? selectedTypes : [...selectedTypes, depTypeId];
    setSelectedTypes(next);
    runPreview(next);
  };

  const validateRenameId = (origId: string, candidate: string): string | null => {
    const v = candidate.trim();
    if (!v) return 'Field ID is required';
    if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(v)) return 'Must start with a letter and use only letters, digits, _ or -';
    if (existingFieldIds.has(v)) return 'Already exists in the library';
    if (plan) {
      for (const f of plan.fields) {
        if (f.id !== origId && f.status === 'new' && f.id === v) return 'Collides with another new field in this import';
      }
      for (const [k, r] of Object.entries(resolutions)) {
        if (k !== origId && r.action === 'rename' && r.newId.trim() === v) return 'Duplicate renamed Field ID';
      }
    }
    return null;
  };

  const hasInvalidRename = React.useMemo(() => {
    if (!plan) return false;
    for (const f of plan.fields) {
      if (f.status === 'conflict') {
        const r = resolutions[f.id];
        if (r?.action === 'rename' && validateRenameId(f.id, r.newId)) return true;
      }
    }
    return false;
  }, [plan, resolutions, existingFieldIds]);

  const applyImport = () => {
    if (!plan) return;
    setBusy(true);
    setError(null);
    const payloadRes: Record<string, any> = {};
    for (const f of plan.fields) {
      if (f.status === 'new') payloadRes[f.id] = { action: 'create' };
      else if (f.status === 'match') payloadRes[f.id] = { action: 'reuse' };
      else if (f.status === 'update') payloadRes[f.id] = { action: 'update' };
      else {
        const r = resolutions[f.id] ?? { action: 'skip', newId: '', newLabel: '' };
        payloadRes[f.id] =
          r.action === 'rename'
            ? { action: 'rename', newId: r.newId.trim(), newLabel: r.newLabel.trim() }
            : r.action === 'merge' || f.status === 'merged'
              ? { action: f.existing ? 'update' : 'create' }
              : { action: 'skip' };
      }
    }
    apiPost<ImportApplyResult>(siteId, {
      action: 'import-apply',
      sourceSite: plan.sourceSite,
      typeIds: selectedTypes,
      resolutions: payloadRes,
      typeOverrides
    }).subscribe({
      next: (r) => {
        setBusy(false);
        if (!r.success) {
          setError(r.error || 'Import failed');
          return;
        }
        setResult(r);
        setStep(2);
        props.reload();
        props.notify(`Imported ${r.typesSaved.length} type(s) and ${r.fieldsCreated.length + r.fieldsRenamed.length} field(s)`, 'success');
      },
      error: (e) => {
        setBusy(false);
        setError(errorMessage(e));
      }
    });
  };

  const statusChip = (f: ImportFieldPlan) => {
    if (f.status === 'new') return <Chip size="small" color="success" label="New" />;
    if (f.status === 'match') return <Chip size="small" color="info" label="Match" />;
    if (f.status === 'update') return <Chip size="small" color="warning" label="Updated (raise limits)" />;
    if (f.status === 'merged') return <Chip size="small" color="secondary" label="Merged" />;
    return <Chip size="small" color="error" label="Conflict" />;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }} data-testid="import-view">
      <Stepper activeStep={step}>
        <Step>
          <StepLabel>Pick source project &amp; types</StepLabel>
        </Step>
        <Step>
          <StepLabel>Preview &amp; resolve collisions</StepLabel>
        </Step>
        <Step>
          <StepLabel>Results</StepLabel>
        </Step>
      </Stepper>

      {error && <Alert severity="error">{error}</Alert>}
      {!canEdit && <Alert severity="info">You have read-only access to this library. You can preview imports, but saving requires write access.</Alert>}

      {step === 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Typography variant="subtitle1" fontWeight={600}>
              1. Source project (read-only)
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Select any accessible project in this Studio. Content types are read from <code>/config/studio/content-types/</code> without modifying the source project.
            </Typography>
            <FormControl size="small" sx={{ maxWidth: 420 }}>
              <InputLabel id="import-source-site-label">Source project</InputLabel>
              <Select
                labelId="import-source-site-label"
                label="Source project"
                value={sourceSite}
                onChange={(e) => setSourceSite(String(e.target.value))}
              >
                {sourceSites.map((s) => (
                  <MenuItem key={s.siteId} value={s.siteId}>
                    {s.name} ({s.siteId}){s.isSelf ? ' · current project' : ''}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Paper>

          <Paper variant="outlined" sx={{ p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Typography variant="subtitle1" fontWeight={600}>
              2. Content types in {sourceSite || '—'} ({sourceTypes.length})
            </Typography>
            {loadingTypes && <CircularProgress size={22} />}
            {!loadingTypes && sourceTypes.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                No content types found in this project.
              </Typography>
            )}
            {!loadingTypes && sourceTypes.length > 0 && (
              <Box sx={{ display: "flex", gap: "8px" }}>
                <Button size="small" variant="outlined" onClick={() => setSelectedTypes(sourceTypes.map((t) => t.id))}>Select all</Button>
                <Button size="small" onClick={() => setSelectedTypes([])}>Select none</Button>
              </Box>
            )}
            {!loadingTypes &&
              sourceTypes.map((t) => (
                <Box key={t.id} sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FormControlLabel
                    control={<Checkbox checked={selectedTypes.includes(t.id)} onChange={() => toggleType(t.id)} />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Typography variant="body2" fontWeight={500}>
                          {t.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.id}
                        </Typography>
                        <Chip size="small" variant="outlined" label={t.objectType} />
                      </Box>
                    }
                  />
                </Box>
              ))}
          </Paper>

          <Box>
            <Button variant="contained" disabled={busy || selectedTypes.length === 0} onClick={() => runPreview(selectedTypes)}>
              {busy ? 'Analyzing…' : `Preview import (${selectedTypes.length})`}
            </Button>
          </Box>
        </Box>
      )}

      {step === 1 && plan && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }} data-testid="import-preview">
          <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Import preview from {plan.sourceSite}
            </Typography>
            <Chip size="small" color="success" label={`${plan.summary.newFields} New`} />
            <Chip size="small" color="info" label={`${plan.summary.matchingFields} Match`} />
            {(plan.summary.updatedFields ?? 0) > 0 && <Chip size="small" color="warning" label={`${plan.summary.updatedFields} Updated`} />}
            <Chip size="small" color={plan.summary.conflicts > 0 ? 'error' : 'default'} label={`${plan.summary.conflicts} Conflict`} />
            {(plan.summary.mergedFields ?? 0) > 0 && <Chip size="small" color="secondary" label={`${plan.summary.mergedFields} Merged`} />}
            {(plan.summary.controlOverrides ?? 0) > 0 && <Chip size="small" color="secondary" variant="outlined" label={`${plan.summary.controlOverrides} Control override(s)`} />}
          </Box>

          {plan.dependencies.length > 0 && (
            <Paper variant="outlined" sx={{ p: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Typography variant="subtitle2">Referenced type dependencies</Typography>
              <Typography variant="body2" color="text.secondary">
                Node-selector fields in the selected types reference these content types, which are not yet in your library:
              </Typography>
              {plan.dependencies.map((d) => (
                <Box key={d.typeId} sx={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <Chip size="small" variant="outlined" label={d.typeId} />
                  {d.availableInSource ? (
                    <Button size="small" variant="outlined" disabled={busy} onClick={() => includeDependency(d.typeId)}>
                      Import dependency in this run
                    </Button>
                  ) : (
                    <Typography variant="caption" color="text.secondary">
                      Not present in {plan.sourceSite}
                    </Typography>
                  )}
                </Box>
              ))}
            </Paper>
          )}

          {(plan.notes ?? []).length > 0 && (
            <Alert severity="info" data-testid="import-notes">
              {(plan.notes ?? []).map((n, i) => (
                <div key={i}>{n}</div>
              ))}
            </Alert>
          )}
          <Paper variant="outlined" sx={{ p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Typography variant="subtitle2">Fields ({plan.fields.length})</Typography>
            <Typography variant="caption" color="text.secondary">
              Compatible control-only differences (e.g. file-name vs auto-filename, input vs textarea) are a Match with a per-type control override. Differences in size and maxlength are treated as a Match (using the largest value seen; if larger than an existing library field, the library field is marked Updated and regenerates affected types). When definitions of the same field differ (between source types, or from the library), they are Merged into one best-fit library field: the largest limits, the smallest minimums, the control most types use (or the more capable control when controls are incompatible), the union of allowed types and repeat members, and optional unless every type requires it. Each type that differs keeps its own settings as per-type overrides, so its generated form stays equivalent to the source. Field ids that differ only in case share one library field. You can still choose "Import as new field" for a merged field.
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Field</TableCell>
                  <TableCell>Control</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {plan.fields.map((f) => {
                  const res = resolutions[f.id] ?? { action: 'skip', newId: f.id + '_imported', newLabel: f.proposed.label };
                  const renameErr = f.status === 'conflict' && res.action === 'rename' ? validateRenameId(f.id, res.newId) : null;
                  return (
                    <React.Fragment key={f.id}>
                      <TableRow>
                        <TableCell>
                          <Typography variant="body2" fontWeight={500}>
                            {f.proposed.label || f.id}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {f.id}
                          </Typography>
                        </TableCell>
                        <TableCell>{getControlSpec(f.proposed.control).label}{(f.overrides ?? []).length > 0 && <Chip size="small" color="secondary" variant="outlined" sx={{ ml: "6px" }} label={`+${(f.overrides ?? []).length} override(s)`} />}</TableCell>
                        <TableCell>{statusChip(f)}</TableCell>
                        <TableCell>
                          {f.status === 'new' && (
                            <Typography variant="body2" color="success.main">
                              Will create in library
                            </Typography>
                          )}
                          {f.status === 'match' && (
                            <Typography variant="body2" color="info.main">
                              Reuse existing field
                            </Typography>
                          )}
                          {f.status === 'update' && (
                            <Typography variant="body2" color="warning.main">
                              Raise {(f.limitChanges ?? []).map((c) => `${c.attr}: ${c.from} → ${c.to}`).join(", ")} (regenerates existing types)
                            </Typography>
                          )}
                          {f.status === 'merged' && (
                            <RadioGroup
                              row
                              value={res.action === 'rename' ? 'rename' : 'merge'}
                              onChange={(e) =>
                                setResolutions((prev) => ({
                                  ...prev,
                                  [f.id]: { ...res, action: e.target.value as 'skip' | 'rename' }
                                }))
                              }
                            >
                              <FormControlLabel value="merge" control={<Radio size="small" />} label="Use merged field" />
                              <FormControlLabel value="rename" control={<Radio size="small" />} label="Import as new field" />
                            </RadioGroup>
                          )}
                          {f.status === 'conflict' && (
                            <RadioGroup
                              row
                              value={res.action}
                              onChange={(e) =>
                                setResolutions((prev) => ({
                                  ...prev,
                                  [f.id]: { ...res, action: e.target.value as 'skip' | 'rename' }
                                }))
                              }
                            >
                              <FormControlLabel value="skip" control={<Radio size="small" />} label="Do not import (skip)" />
                              <FormControlLabel value="rename" control={<Radio size="small" />} label="Import as new field" />
                            </RadioGroup>
                          )}
                        </TableCell>
                      </TableRow>
                      {f.status === 'merged' && (
                        <TableRow>
                          <TableCell colSpan={4} sx={{ bgcolor: 'action.hover', py: '10px' }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <Alert severity="info" sx={{ py: 0 }}>
                                Field <b>{f.id}</b> is merged from {(f.usedByTypes ?? []).length} type(s){(f.sourceIds ?? []).length > 1 ? ` (source ids ${(f.sourceIds ?? []).join(', ')})` : ''}. Chosen: {(f.chosen ?? []).join('; ')}.
                              </Alert>
                              {(f.overrides ?? []).length > 0 && (
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                  {(f.overrides ?? []).map((o: any, i: number) => (
                                    <Typography key={i} variant="caption">
                                      <b>{o.typeId}</b>: keeps {o.summary}
                                    </Typography>
                                  ))}
                                </Box>
                              )}
                              {res.action === 'rename' && (
                                <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                  <TextField size="small" label="New field ID / variable name" value={res.newId} onChange={(e) => setResolutions((prev) => ({ ...prev, [f.id]: { ...res, newId: e.target.value } }))} />
                                  <TextField size="small" label="New label" value={res.newLabel} onChange={(e) => setResolutions((prev) => ({ ...prev, [f.id]: { ...res, newLabel: e.target.value } }))} />
                                </Box>
                              )}
                            </Box>
                          </TableCell>
                        </TableRow>
                      )}
                      {f.status === 'conflict' && (
                        <TableRow>
                          <TableCell colSpan={4} sx={{ bgcolor: 'action.hover', py: '10px' }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <Alert severity="error" sx={{ py: 0 }}>
                                {f.conflictScope === "between-types" ? <>Field <b>{f.id}</b> has conflicting definitions across {(f.usedByTypes ?? []).length} types ({(f.usedByTypes ?? []).join(", ")}). It is skipped by default.</> : <>Field <b>{f.id}</b> already exists in the library with a different definition (used by {(f.usedByTypes ?? []).join(", ")}). It is skipped by default unless you choose "Import as new field".</>}
                              </Alert>
                              <Table size="small" sx={{ bgcolor: 'background.paper' }}>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Property</TableCell>
                                    <TableCell>Existing in library</TableCell>
                                    <TableCell>Incoming from {plan.sourceSite}</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {f.diffs.map((d) => (
                                    <TableRow key={d.attr}>
                                      <TableCell>
                                        <code>{d.attr}</code>
                                      </TableCell>
                                      <TableCell>{d.existing || '—'}</TableCell>
                                      <TableCell>{d.proposed || '—'}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                              {res.action === 'rename' && (
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                    <TextField
                                      size="small"
                                      label="New field ID / variable name"
                                      value={res.newId}
                                      error={!!renameErr}
                                      helperText={renameErr || 'Must be unique in the library'}
                                      onChange={(e) =>
                                        setResolutions((prev) => ({ ...prev, [f.id]: { ...res, newId: e.target.value } }))
                                      }
                                    />
                                    <TextField
                                      size="small"
                                      label="New label"
                                      value={res.newLabel}
                                      onChange={(e) =>
                                        setResolutions((prev) => ({ ...prev, [f.id]: { ...res, newLabel: e.target.value } }))
                                      }
                                    />
                                  </Box>
                                  <Alert severity="warning" sx={{ py: 0 }}>
                                    The generated form for the imported type will use the new variable name (<code>{res.newId.trim() || '…'}</code>), so existing content in <b>{plan.sourceSite}</b> stores data under the old name (<code>{f.id}</code>).
                                  </Alert>
                                </Box>
                              )}
                            </Box>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </Paper>

          <Paper variant="outlined" sx={{ p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Typography variant="subtitle2">Content types ({plan.types.length})</Typography>
            {plan.types.map((t) => {
              const ov = typeOverrides[t.id] ?? { action: 'create', targetTypeId: t.id };
              const needsChoice = t.status === 'exists' || !!t.unmanagedLocalForm;
              return (
                <Box key={t.id} sx={{ p: '10px', border: 1, borderColor: 'divider', borderRadius: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Typography variant="body2" fontWeight={600}>
                      {t.type.label} ({t.id})
                    </Typography>
                    <Chip size="small" variant="outlined" label={`${t.type.sections.length} section(s)`} />
                    {t.status === 'exists' && <Chip size="small" color="warning" label="Already in library" />}
                    {t.status === 'new' && t.unmanagedLocalForm && <Chip size="small" color="warning" label="Unmanaged form exists locally" />}
                    {!needsChoice && <Chip size="small" color="success" label="New type" />}
                  </Box>
                  {needsChoice && (
                    <>
                      <Alert severity="warning" sx={{ py: 0 }}>
                        {t.status === 'exists'
                          ? `Type ${t.id} already exists in this library (${t.existingLabel || t.id}). It will not be overwritten unless you choose Overwrite.`
                          : `An unmanaged form-definition.xml already exists locally for ${t.id}. Choose Rename (e.g. ${t.suggestedRenameId}) to keep it untouched, or Overwrite explicitly.`}
                      </Alert>
                      <RadioGroup
                        row
                        value={ov.action}
                        onChange={(e) =>
                          setTypeOverrides((prev) => ({
                            ...prev,
                            [t.id]: { ...ov, action: e.target.value as TypeResolution['action'] }
                          }))
                        }
                      >
                        <FormControlLabel value="skip" control={<Radio size="small" />} label="Do not import (skip)" />
                        <FormControlLabel value="rename" control={<Radio size="small" />} label="Import with new type ID" />
                        <FormControlLabel value="overwrite" control={<Radio size="small" />} label="Overwrite existing" />
                      </RadioGroup>
                      {ov.action === 'rename' && (
                        <TextField
                          size="small"
                          label="Target type ID"
                          value={ov.targetTypeId}
                          sx={{ maxWidth: 360 }}
                          onChange={(e) =>
                            setTypeOverrides((prev) => ({ ...prev, [t.id]: { ...ov, targetTypeId: e.target.value } }))
                          }
                        />
                      )}
                    </>
                  )}
                </Box>
              );
            })}
          </Paper>

          <Box sx={{ display: 'flex', gap: '8px' }}>
            <Button onClick={() => setStep(0)}>Back</Button>
            {canEdit && (
              <Button variant="contained" disabled={busy || hasInvalidRename} onClick={applyImport}>
                {busy ? 'Importing…' : 'Save imported fields & types'}
              </Button>
            )}
          </Box>
        </Box>
      )}

      {step === 2 && result && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Alert severity="success">
            Import complete: {result.fieldsCreated.length} field(s) created, {result.fieldsReused.length} reused, {result.fieldsRenamed.length} renamed, {result.fieldsSkipped.length} skipped, {result.typesSaved.length} type(s) saved.
          </Alert>
          {result.fieldsRenamed.length > 0 && (
            <Paper variant="outlined" sx={{ p: '12px' }}>
              <Typography variant="subtitle2">Renamed fields</Typography>
              {result.fieldsRenamed.map((r) => (
                <Typography key={r.to} variant="body2">
                  <code>{r.from}</code> → <code>{r.to}</code> ({r.label})
                </Typography>
              ))}
            </Paper>
          )}
          {result.typesSaved.length > 0 && (
            <Paper variant="outlined" sx={{ p: '12px' }}>
              <Typography variant="subtitle2">Saved types</Typography>
              {result.typesSaved.map((t) => (
                <Typography key={t.id} variant="body2">
                  {t.id}
                  {t.originalId !== t.id ? ` (from ${t.originalId})` : ''}
                </Typography>
              ))}
            </Paper>
          )}
          <IssueList issues={result.validation?.issues ?? []} title="Post-import validation" />
          <Box>
            <Button
              variant="outlined"
              onClick={() => {
                setStep(0);
                setPlan(null);
                setResult(null);
              }}
            >
              Import more types
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default ImportView;
