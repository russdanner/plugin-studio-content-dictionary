/*
 * Content Model Manager - publish wizard & per-type "Where published" status view across all accessible projects.
 */

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import {
  apiGet,
  apiPost,
  errorMessage,
  ModelList,
  PlanFile,
  PlanResult,
  ProjectTypeStatus,
  PublishResult,
  PublishStatusResult,
  SiteInfo,
  TypePublishStatus
} from './api';
import { FRAGMENTS_ENABLED } from './api';
import { DiffView, IssueList } from './common';

export function projectStatusChip(p: ProjectTypeStatus) {
  if (p.kind === 'managed') {
    if (p.state === 'up-to-date') {
      return <Chip size="small" color="success" label={`Managed · v${p.recordedVersion ?? '?'} · Up to date`} />;
    }
    if (p.state === 'outdated') {
      return <Chip size="small" color="warning" label={`Managed · v${p.recordedVersion ?? '?'} → v${p.modelVersion ?? '?'} · Outdated`} />;
    }
    if (p.state === 'drifted') {
      return <Chip size="small" color="error" label={`Managed · v${p.recordedVersion ?? '?'} · Drifted (hand-edited)`} />;
    }
    return <Chip size="small" color="error" label="Managed · Missing in target" />;
  }
  if (p.kind === 'source') {
    return (
      <Chip
        size="small"
        variant="outlined"
        label={p.matchesGenerated ? 'Source · Matches generated' : 'Source'}
      />
    );
  }
  if (p.kind === 'unmanaged') {
    return p.matchesGenerated ? (
      <Chip size="small" color="info" variant="outlined" label="Unmanaged · Matches generated" />
    ) : (
      <Chip size="small" color="warning" variant="outlined" label="Unmanaged · Differs from generated" />
    );
  }
  return <Chip size="small" variant="outlined" label="Doesn't have it" sx={{ opacity: 0.6 }} />;
}

export function PublishView(props: {
  siteId: string;
  model: ModelList;
  canEdit: boolean;
  reload(): void;
  notify(msg: string, severity?: 'success' | 'error' | 'info'): void;
  initialTypes?: string[];
}) {
  const { siteId, model, canEdit } = props;
  const [step, setStep] = React.useState(0);
  const [types, setTypes] = React.useState<string[]>(props.initialTypes ?? []);
  const [targets, setTargets] = React.useState<string[]>([]);
  const [sites, setSites] = React.useState<SiteInfo[]>([]);
  const [plan, setPlan] = React.useState<PlanResult | null>(null);
  const [overwrite, setOverwrite] = React.useState<string[]>([]);
  const [result, setResult] = React.useState<PublishResult | null>(null);
  const [pubStatus, setPubStatus] = React.useState<PublishStatusResult | null>(null);
  const [selectedStatusType, setSelectedStatusType] = React.useState<string>('');
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const loadStatus = React.useCallback(() => {
    apiGet<PublishStatusResult>(siteId, { action: 'publish-status' }).subscribe({
      next: (r) => {
        setPubStatus(r);
        setSites(r.sites ?? []);
        if (!selectedStatusType && r.types?.length > 0) {
          setSelectedStatusType(r.types[0].typeId);
        }
      },
      error: (e) => setError(errorMessage(e))
    });
  }, [siteId, selectedStatusType]);

  React.useEffect(() => {
    loadStatus();
  }, [siteId]);

  const statusByType = React.useMemo(() => {
    const m: Record<string, TypePublishStatus> = {};
    for (const t of pubStatus?.types ?? []) m[t.typeId] = t;
    return m;
  }, [pubStatus]);

  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const review = () => {
    setBusy(true);
    setError(null);
    apiPost<PlanResult>(siteId, { action: 'plan', types, targets }).subscribe({
      next: (r) => {
        setBusy(false);
        setPlan(r);
        setOverwrite([]);
        setStep(1);
      },
      error: (e) => {
        setBusy(false);
        setError(errorMessage(e));
      }
    });
  };

  const publish = () => {
    setBusy(true);
    setError(null);
    apiPost<PublishResult>(siteId, { action: 'publish', types, targets, overwrite }).subscribe({
      next: (r) => {
        setBusy(false);
        setResult(r);
        setStep(2);
        props.reload();
        loadStatus();
      },
      error: (e) => {
        setBusy(false);
        setError(errorMessage(e));
      }
    });
  };

  const fileChip = (f: PlanFile) => {
    if (f.action === 'removed-from-model') return <Chip size="small" color="warning" label="Removed from model · left in place" />;
    if (f.drift) return <Chip size="small" color="error" label="Drift: changed by hand in target" />;
    if (f.unmanaged) return <Chip size="small" color="warning" label="Exists in target, not from this manager" />;
    if (f.action === 'create') return <Chip size="small" color="success" label="Create" />;
    if (f.action === 'update') return <Chip size="small" color="info" label="Update" />;
    return <Chip size="small" label="Unchanged" />;
  };

  const summarizeType = (typeId: string) => {
    const st = statusByType[typeId];
    if (!st) return null;
    const managed = st.projects.filter((p) => p.kind === 'managed').length;
    const drifted = st.projects.filter((p) => p.state === 'drifted').length;
    const outdated = st.projects.filter((p) => p.state === 'outdated').length;
    const unmanagedList = st.projects.filter((p) => p.kind === 'unmanaged');
    const unmanaged = unmanagedList.length;
    const sources = st.projects.filter((p) => p.kind === 'source');
    return (
      <Box sx={{ display: 'inline-flex', gap: '4px', ml: '6px', flexWrap: 'wrap' }}>
        {sources.length > 0 && (
          <Tooltip title={'Imported from: ' + sources.map((p) => p.siteName || p.siteId).join(', ')}>
            <Chip size="small" variant="outlined" label="Source" />
          </Tooltip>
        )}
        {managed > 0 && <Chip size="small" color="success" variant="outlined" label={`${managed} managed`} />}
        {outdated > 0 && <Chip size="small" color="warning" label={`${outdated} outdated`} />}
        {drifted > 0 && <Chip size="small" color="error" label={`${drifted} drifted`} />}
        {unmanaged > 0 && (
          <Tooltip title={'Unmanaged in: ' + unmanagedList.map((p) => p.siteName || p.siteId).join(', ')}>
            <Chip size="small" color="info" variant="outlined" label={`${unmanaged} unmanaged`} />
          </Tooltip>
        )}
        {managed === 0 && unmanaged === 0 && <Chip size="small" variant="outlined" label="Not published yet" sx={{ opacity: 0.7 }} />}
      </Box>
    );
  };

  const activeTypeStatus =
    (selectedStatusType && statusByType[selectedStatusType]) || (pubStatus?.types && pubStatus.types[0]) || null;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }} data-testid="publish-view">
      <Stepper activeStep={step}>
        <Step>
          <StepLabel>Pick types and projects</StepLabel>
        </Step>
        <Step>
          <StepLabel>Review closure and diff</StepLabel>
        </Step>
        <Step>
          <StepLabel>Results</StepLabel>
        </Step>
      </Stepper>
      {error && <Alert severity="error">{error}</Alert>}

      {step === 0 && (
        <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Paper variant="outlined" sx={{ p: '12px', flex: '1 1 340px' }}>
            <Typography variant="subtitle2" sx={{ mb: '6px' }}>
              Types
            </Typography>
            {model.types.map((t) => (
              <Box key={t.id} sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', py: '2px' }}>
                <FormControlLabel
                  control={<Checkbox checked={types.includes(t.id)} onChange={() => setTypes(toggle(types, t.id))} />}
                  label={`${t.label || t.id} (${t.id})`}
                />
                {summarizeType(t.id)}
              </Box>
            ))}
            {model.types.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                No types yet.
              </Typography>
            )}
          </Paper>
          <Paper variant="outlined" sx={{ p: '12px', flex: '1 1 360px', maxHeight: 340, overflow: 'auto' }}>
            <Typography variant="subtitle2" sx={{ mb: '6px' }}>
              Target projects ({sites.length})
            </Typography>
            {sites.map((s) => {
              const focusTypeId = types.length === 1 ? types[0] : activeTypeStatus?.typeId;
              const projStatus = focusTypeId ? statusByType[focusTypeId]?.projects.find((p) => p.siteId === s.siteId) : undefined;
              return (
                <Box key={s.siteId} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', py: '2px' }}>
                  <FormControlLabel
                    control={<Checkbox checked={targets.includes(s.siteId)} onChange={() => setTargets(toggle(targets, s.siteId))} />}
                    label={`${s.name} (${s.siteId})${s.canWrite ? '' : ' · read only'}`}
                  />
                  {projStatus && projectStatusChip(projStatus)}
                </Box>
              );
            })}
          </Paper>
          <Box sx={{ flexBasis: '100%' }}>
            <Button variant="contained" disabled={busy || types.length === 0 || targets.length === 0} onClick={review}>
              Review dependencies and diff
            </Button>
          </Box>
        </Box>
      )}

      {step === 1 && plan && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Paper variant="outlined" sx={{ p: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Typography variant="subtitle2">Dependency closure</Typography>
            <Box sx={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {plan.closure.types.map((t) => (
                <Chip key={t} size="small" color={plan.selected.includes(t) ? 'primary' : 'default'} label={plan.selected.includes(t) ? t : `${t} (dependency)`} />
              ))}
            </Box>
            {plan.closure.externalTypes.length > 0 && (
              <Alert severity="warning">Referenced types not managed here (not copied): {plan.closure.externalTypes.join(', ')}</Alert>
            )}
            {FRAGMENTS_ENABLED && (
            <Typography variant="body2" color="text.secondary">
              Fragments (expanded into fields): {plan.closure.fragments.join(', ') || 'none'}
            </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              Fields: {plan.closure.fields.join(', ') || 'none'}
            </Typography>
          </Paper>
          {plan.blocked && <IssueList issues={plan.issues} title="Blocked by validation errors" />}
          {plan.targets.map((t) => (
            <Paper key={t.targetSite} variant="outlined" sx={{ p: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Typography variant="subtitle2">{t.targetSite}</Typography>
              {t.error && <Alert severity="error">{t.error}</Alert>}
              {t.files.map((f) => {
                const key = `${t.targetSite}:${f.path}`;
                return (
                  <Box key={f.path} sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <Typography variant="body2" fontWeight={600}>
                        {f.typeId}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {f.path}
                      </Typography>
                      {fileChip(f)}
                      {(f.drift || f.unmanaged) && canEdit && (
                        <FormControlLabel
                          control={<Checkbox size="small" checked={overwrite.includes(key)} onChange={() => setOverwrite(toggle(overwrite, key))} />}
                          label="Overwrite anyway"
                        />
                      )}
                    </Box>
                    {f.action === 'removed-from-model' && (
                      <Typography variant="caption" color="text.secondary">
                        {f.message} Content items of this type in the target: {f.contentCount === -1 ? 'unknown' : f.contentCount}
                      </Typography>
                    )}
                    {f.diff && f.diff.length > 0 && <DiffView lines={f.diff} />}
                  </Box>
                );
              })}
            </Paper>
          ))}
          <Box sx={{ display: 'flex', gap: '8px' }}>
            <Button onClick={() => setStep(0)}>Back</Button>
            {canEdit && (
              <Button variant="contained" disabled={busy || plan.blocked} onClick={publish}>
                Push to target sandboxes
              </Button>
            )}
          </Box>
        </Box>
      )}

      {step === 2 && result && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {result.results.map((r) => (
            <Paper key={r.targetSite} variant="outlined" sx={{ p: '12px' }}>
              <Typography variant="subtitle2">{r.targetSite}</Typography>
              {r.error && <Alert severity="error">{r.error}</Alert>}
              {r.files.map((f) => (
                <Typography key={f.path} variant="body2">
                  {f.typeId}: {f.result}
                  {f.contentCount !== undefined && f.contentCount >= 0 ? ` (${f.contentCount} content item(s) in target)` : ''}
                </Typography>
              ))}
            </Paper>
          ))}
          <Button
            onClick={() => {
              setStep(0);
              setResult(null);
              setPlan(null);
            }}
          >
            Start another publish
          </Button>
        </Box>
      )}

      <Paper variant="outlined" sx={{ p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }} data-testid="where-published">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <Typography variant="subtitle1" fontWeight={600}>
            Where published
          </Typography>
          <Box sx={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(pubStatus?.types ?? []).map((t) => (
              <Chip
                key={t.typeId}
                size="small"
                color={activeTypeStatus?.typeId === t.typeId ? 'primary' : 'default'}
                variant={activeTypeStatus?.typeId === t.typeId ? 'filled' : 'outlined'}
                label={`${t.label || t.typeId} (${t.typeId})`}
                onClick={() => setSelectedStatusType(t.typeId)}
              />
            ))}
          </Box>
        </Box>

        {!activeTypeStatus && (
          <Typography variant="body2" color="text.secondary">
            No content types in the library yet.
          </Typography>
        )}

        {activeTypeStatus && (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Project</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Version / Fingerprint</TableCell>
                <TableCell>Last Push</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {activeTypeStatus.projects.map((p) => (
                <TableRow key={p.siteId}>
                  <TableCell>
                    <Typography variant="body2" fontWeight={500}>
                      {p.siteName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {p.siteId}
                    </Typography>
                  </TableCell>
                  <TableCell>{projectStatusChip(p)}</TableCell>
                  <TableCell>
                    {p.kind === 'managed' ? (
                      <Typography variant="caption">
                        v{p.recordedVersion ?? '?'} · <code>{p.fingerprint || '—'}</code>
                      </Typography>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        —
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {p.pushedAt || '—'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}

export default PublishView;
