/*
 * Content Model Manager - shared UI pieces.
 */

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import {
  FieldDef,
  FragmentDef,
  Issue,
  Member,
  SaveResult,
  TargetImpact
} from './api';
import { FRAGMENTS_ENABLED } from './api';

export const row = (gap = 8): React.CSSProperties | any => ({ display: 'flex', alignItems: 'center', gap: `${gap}px` });

export function Icon({ children }: { children: React.ReactNode }) {
  return <React.Suspense fallback={null}>{children}</React.Suspense>;
}

export function IssueList({ issues, title }: { issues: Issue[]; title?: string }) {
  if (!issues || issues.length === 0) return null;
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {title && (
        <Typography variant="subtitle2" component="h3">
          {title}
        </Typography>
      )}
      {issues.map((i, idx) => (
        <Alert key={idx} severity={i.level === 'error' ? 'error' : 'warning'} sx={{ py: 0 }}>
          {i.message}
          {i.paths && i.paths.length > 1 && (
            <Box component="ul" sx={{ m: 0, pl: '18px' }}>
              {i.paths.map((p, k) => (
                <li key={k}>{p.join(' › ')}</li>
              ))}
            </Box>
          )}
        </Alert>
      ))}
    </Box>
  );
}

export function MemberChip({ member, fields }: { member: Member; fields: FieldDef[] }) {
  if (member.kind === 'fragment') {
    return <Chip size="small" color="secondary" variant="outlined" label={`Fragment · ${member.ref}`} />;
  }
  const f = fields.find((x) => x.id === member.ref);
  return <Chip size="small" variant="outlined" label={f ? f.id : member.ref} />;
}

/** Ordered list of field/fragment members with add, reorder and remove. Used by fragments, repeat groups and type sections. */
export function MemberListEditor(props: {
  members: Member[];
  fields: FieldDef[];
  fragments: FragmentDef[];
  onChange(members: Member[]): void;
  disabled?: boolean;
  allowRepeatFields?: boolean;
  excludeFragments?: string[];
  emptyText?: string;
}) {
  const { members, fields, fragments, onChange, disabled } = props;
  const [pick, setPick] = React.useState('');
  const move = (i: number, d: number) => {
    const next = members.slice();
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const add = () => {
    if (!pick) return;
    const [kind, ...rest] = pick.split(':');
    onChange([...members, { kind: kind as Member['kind'], ref: rest.join(':') }]);
    setPick('');
  };
  const fieldChoices = fields.filter((f) => props.allowRepeatFields !== false || f.control !== 'repeat');
  const fragmentChoices = fragments.filter((f) => !(props.excludeFragments ?? []).includes(f.id));
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {members.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          {props.emptyText ?? (FRAGMENTS_ENABLED ? 'No fields or fragments yet.' : 'No fields yet.')}
        </Typography>
      )}
      {members.map((m, i) => {
        const f = m.kind === 'field' ? fields.find((x) => x.id === m.ref) : undefined;
        const fr = m.kind === 'fragment' ? fragments.find((x) => x.id === m.ref) : undefined;
        const missing = m.kind === 'field' ? !f : !fr;
        return (
          <Paper
            key={`${m.kind}:${m.ref}:${i}`}
            variant="outlined"
            sx={{ px: '10px', py: '6px', display: 'flex', alignItems: 'center', gap: '8px', borderStyle: m.kind === 'fragment' ? 'dashed' : 'solid' }}
          >
            <MemberChip member={m} fields={fields} />
            <Typography variant="body2" sx={{ flexGrow: 1 }} color={missing ? 'error' : 'text.primary'}>
              {missing ? `Missing ${m.kind} "${m.ref}"` : m.kind === 'field' ? f!.label : fr!.label}
              {f?.control === 'repeat' && (
                <Typography component="span" variant="caption" color="text.secondary">
                  {' '}
                  · repeat of {(f.members ?? []).length} member(s)
                </Typography>
              )}
              {f?.control === 'node-selector' && (
                <Typography component="span" variant="caption" color="text.secondary">
                  {' '}
                  · {(f.allowedTypes ?? []).join(', ')}
                </Typography>
              )}
            </Typography>
            <Tooltip title="Move up">
              <span>
                <IconButton size="small" disabled={disabled || i === 0} onClick={() => move(i, -1)} aria-label="Move up">
                  <Icon>
                    <ArrowUpwardRoundedIcon fontSize="small" />
                  </Icon>
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Move down">
              <span>
                <IconButton size="small" disabled={disabled || i === members.length - 1} onClick={() => move(i, 1)} aria-label="Move down">
                  <Icon>
                    <ArrowDownwardRoundedIcon fontSize="small" />
                  </Icon>
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Remove">
              <span>
                <IconButton
                  size="small"
                  disabled={disabled}
                  onClick={() => onChange(members.filter((_, k) => k !== i))}
                  aria-label="Remove"
                >
                  <Icon>
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </Icon>
                </IconButton>
              </span>
            </Tooltip>
          </Paper>
        );
      })}
      {!disabled && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TextField select size="small" label={FRAGMENTS_ENABLED ? 'Add field or fragment' : 'Add field'} value={pick} onChange={(e) => setPick(e.target.value)} sx={{ minWidth: 280 }}>
            {fieldChoices.map((f) => (
              <MenuItem key={`field:${f.id}`} value={`field:${f.id}`}>
                {f.id} · {f.label}
                {f.control === 'repeat' ? ' (repeat)' : ''}
              </MenuItem>
            ))}
            {FRAGMENTS_ENABLED && fragmentChoices.map((f) => (
              <MenuItem key={`fragment:${f.id}`} value={`fragment:${f.id}`}>
                Fragment · {f.label} ({f.id})
              </MenuItem>
            ))}
          </TextField>
          <Button size="small" variant="outlined" onClick={add} disabled={!pick}>
            Add
          </Button>
        </Box>
      )}
    </Box>
  );
}

/** Impact shown before a save is confirmed: affected types, fragments, repeat groups and target projects. */
export function ImpactSummary({ result }: { result: SaveResult }) {
  const im = result.impact;
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Typography variant="body2">
        {result.isNew ? 'Creating' : 'Saving'} {result.kind} <b>{result.id}</b> affects:
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {im.types.length === 0 && <Chip size="small" label="No types" />}
        {im.types.map((t) => (
          <Chip key={t} size="small" color="primary" variant="outlined" label={t} />
        ))}
      </Box>
      {im.fragments.length > 0 && (
        <Typography variant="body2" color="text.secondary">
          Through fragments: {im.fragments.join(', ')}
        </Typography>
      )}
      {im.repeats.length > 0 && (
        <Typography variant="body2" color="text.secondary">
          Through repeat groups: {im.repeats.join(', ')}
        </Typography>
      )}
      <TargetList targets={im.targets} />
      {result.newErrors && result.newErrors.length > 0 && <IssueList issues={result.newErrors} title="This change would cause errors" />}
    </Box>
  );
}

export function TargetList({ targets }: { targets: TargetImpact[] }) {
  if (!targets || targets.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        No target projects have received these types yet.
      </Typography>
    );
  }
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <Typography variant="body2">Target projects that received affected types (push them from Publish):</Typography>
      {targets.map((t) => (
        <Typography key={t.targetSite} variant="body2" sx={{ pl: '12px' }}>
          <b>{t.targetSite}</b>: {t.types.join(', ')}
        </Typography>
      ))}
    </Box>
  );
}

export function DiffView({ lines }: { lines: { op: string; text: string }[] }) {
  if (!lines || lines.length === 0) {
    return (
      <Typography variant="caption" color="text.secondary">
        No differences.
      </Typography>
    );
  }
  return (
    <Box
      component="pre"
      sx={{
        m: 0,
        p: '8px',
        fontSize: 12,
        fontFamily: 'monospace',
        maxHeight: 320,
        overflow: 'auto',
        bgcolor: 'action.hover',
        borderRadius: 1
      }}
    >
      {lines.map((l, i) => (
        <Box
          key={i}
          component="div"
          sx={{
            whiteSpace: 'pre',
            bgcolor: l.op === '+' ? 'success.light' : l.op === '-' ? 'error.light' : 'transparent',
            color: l.op === ' ' ? 'text.secondary' : 'text.primary'
          }}
        >
          {l.op} {l.text}
        </Box>
      ))}
    </Box>
  );
}


export class ErrorBoundary extends React.Component<
  { name: string; children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { name: string; children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error) {
    console.error('[ContentModelManager] ' + this.props.name + ' crashed:', error);
  }
  render() {
    if (this.state.error) {
      return (
        <Alert
          severity="error"
          sx={{ m: 2 }}
          action={
            <Button size="small" color="inherit" onClick={() => this.setState({ error: null })}>
              Retry
            </Button>
          }
        >
          <Typography variant="subtitle2">{this.props.name} failed to render</Typography>
          <Typography variant="body2" sx={{ fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
            {this.state.error.message || String(this.state.error)}
          </Typography>
        </Alert>
      );
    }
    return this.props.children;
  }
}
