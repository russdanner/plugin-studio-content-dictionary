/*
 * Content Model Manager - full-screen app shell.
 * Views (Fields, Types, Diagram) stay in the tab bar; Import and Publish are actions that open dialogs.
 */

import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import PublishRoundedIcon from '@mui/icons-material/PublishRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { apiGet, errorMessage, ModelList, FRAGMENTS_ENABLED } from './api';
import { ErrorBoundary, Icon, IssueList } from './common';
import FieldsView from './FieldsView';
import FragmentsView from './FragmentsView';
import TypesView from './TypesView';
import DiagramView from './DiagramView';
import ImportView from './ImportView';
import PublishView from './PublishView';

type View = 'fields' | 'fragments' | 'types' | 'diagram';

export function ContentModelApp(props: { siteId?: string }) {
  const active = useActiveSiteId();
  const siteId = props.siteId ?? active;
  const [model, setModel] = React.useState<ModelList | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [view, setView] = React.useState<View>('fields');
  const [openTypeId, setOpenTypeId] = React.useState<string | null>(null);
  const [openFragmentId, setOpenFragmentId] = React.useState<string | null>(null);
  const [showIssues, setShowIssues] = React.useState(false);
  const [importOpen, setImportOpen] = React.useState(false);
  const [publishOpen, setPublishOpen] = React.useState(false);
  const [toast, setToast] = React.useState<{ msg: string; severity: 'success' | 'error' | 'info' } | null>(null);

  const reload = React.useCallback(() => {
    if (!siteId) return;
    apiGet<ModelList>(siteId, { action: 'list' }).subscribe({
      next: (m) => {
        setModel(m);
        setError(null);
      },
      error: (e) => setError(errorMessage(e))
    });
  }, [siteId]);

  React.useEffect(() => {
    reload();
  }, [reload]);

  const notify = (msg: string, severity: 'success' | 'error' | 'info' = 'info') => setToast({ msg, severity });
  const canEdit = !!model?.canEdit;
  const errors = model?.validation?.issues?.filter((i) => i.level === 'error') ?? [];
  const warnings = model?.validation?.issues?.filter((i) => i.level === 'warning') ?? [];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }} data-testid="content-model-app">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', px: '20px', pt: '16px', pb: '6px', flexWrap: 'wrap' }}>
        <Typography variant="h5" component="h1">
          Content Model Manager
        </Typography>
        <Chip size="small" variant="outlined" label={siteId ?? ''} />
        {model && !canEdit && <Chip size="small" label="Read only" />}
        <Box sx={{ flexGrow: 1 }} />
        {model && (
          <Chip
            size="small"
            color={errors.length ? 'error' : warnings.length ? 'warning' : 'success'}
            label={errors.length ? `${errors.length} error(s)` : warnings.length ? `${warnings.length} warning(s)` : 'Model valid'}
            onClick={() => setShowIssues(!showIssues)}
          />
        )}
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '8px',
          px: '20px',
          pb: '8px',
          flexWrap: 'wrap'
        }}
        data-testid="content-model-actions"
      >
        <Button
          size="small"
          variant="outlined"
          disabled={!model}
          startIcon={<Icon><DownloadRoundedIcon fontSize="small" /></Icon>}
          onClick={() => setImportOpen(true)}
        >
          Import
        </Button>
        <Button
          size="small"
          variant="outlined"
          disabled={!model}
          startIcon={<Icon><PublishRoundedIcon fontSize="small" /></Icon>}
          onClick={() => setPublishOpen(true)}
        >
          Publish
        </Button>
        <Button
          size="small"
          startIcon={<Icon><RefreshRoundedIcon fontSize="small" /></Icon>}
          onClick={reload}
        >
          Refresh
        </Button>
      </Box>
      <Tabs value={view} onChange={(_, v) => setView(v)} sx={{ px: '12px', borderBottom: 1, borderColor: 'divider' }}>
        <Tab value="fields" label={`Fields${model ? ` (${(model.fields ?? []).length})` : ''}`} />
        {FRAGMENTS_ENABLED && <Tab value="fragments" label={`Fragments${model ? ` (${(model.fragments ?? []).length})` : ''}`} />}
        <Tab value="types" label={`Types${model ? ` (${(model.types ?? []).length})` : ''}`} />
        <Tab value="diagram" label="Diagram" />
      </Tabs>
      <Box sx={{ flexGrow: 1, overflow: 'auto', p: '20px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: 0 }}>
        {error && <Alert severity="error">{error}</Alert>}
        {showIssues && model && <IssueList issues={model.validation.issues} title="Validation" />}
        {!model && !error && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: '40px' }}>
            <CircularProgress />
          </Box>
        )}
        {model && siteId && view === 'fields' && (
          <ErrorBoundary name="Fields">
            <FieldsView
              siteId={siteId}
              model={model}
              canEdit={canEdit}
              reload={reload}
              notify={notify}
              onOpenType={(id) => {
                setOpenTypeId(id);
                setView('types');
              }}
            />
          </ErrorBoundary>
        )}
        {FRAGMENTS_ENABLED && model && siteId && view === 'fragments' && (
          <FragmentsView siteId={siteId} model={model} canEdit={canEdit} reload={reload} notify={notify} openFragmentId={openFragmentId} />
        )}
        {model && siteId && view === 'types' && (
          <TypesView siteId={siteId} model={model} canEdit={canEdit} reload={reload} notify={notify} openTypeId={openTypeId} />
        )}
        {model && siteId && view === 'diagram' && (
          <DiagramView
            siteId={siteId}
            model={model}
            canEdit={canEdit}
            reload={reload}
            notify={notify}
            onOpenType={(id) => {
              setOpenTypeId(id);
              setView('types');
            }}
            onOpenFragment={(id) => {
              setOpenFragmentId(id);
              setView('fragments');
            }}
          />
        )}
      </Box>

      {importOpen && model && siteId && (
        <Dialog open onClose={() => setImportOpen(false)} maxWidth="xl" fullWidth PaperProps={{ sx: { height: '90vh' } }}>
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ flexGrow: 1 }}>Import Content Types</Box>
            <IconButton aria-label="Close" onClick={() => setImportOpen(false)}>
              <Icon><CloseRoundedIcon /></Icon>
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ overflow: 'auto' }}>
            <ErrorBoundary name="Import">
              <ImportView siteId={siteId} model={model} canEdit={canEdit} reload={reload} notify={notify} />
            </ErrorBoundary>
          </DialogContent>
        </Dialog>
      )}

      {publishOpen && model && siteId && (
        <Dialog open onClose={() => setPublishOpen(false)} maxWidth="xl" fullWidth PaperProps={{ sx: { height: '90vh' } }}>
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ flexGrow: 1 }}>Publish Content Types</Box>
            <IconButton aria-label="Close" onClick={() => setPublishOpen(false)}>
              <Icon><CloseRoundedIcon /></Icon>
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ overflow: 'auto' }}>
            <ErrorBoundary name="Publish">
              <PublishView siteId={siteId} model={model} canEdit={canEdit} reload={reload} notify={notify} />
            </ErrorBoundary>
          </DialogContent>
        </Dialog>
      )}

      <Snackbar
        open={!!toast}
        autoHideDuration={5000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        {toast ? (
          <Alert severity={toast.severity} onClose={() => setToast(null)}>
            {toast.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
}

export default ContentModelApp;
