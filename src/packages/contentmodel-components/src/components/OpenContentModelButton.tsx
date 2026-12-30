import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import ToolsPanelListItemButton from '@craftercms/studio-ui/components/ToolsPanelListItemButton';
import ContentModelApp from './ContentModelApp';

/** Sidebar entry that opens the Content Model Manager full screen. */
export function OpenContentModelButton(props: { title?: string; icon?: { id: string } }) {
  const { title = 'Content Model', icon = { id: '@mui/icons-material/AccountTreeRounded' } } = props;
  const [open, setOpen] = useState(false);
  return (
    <>
      <ToolsPanelListItemButton icon={icon} title={title} onClick={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullScreen
        PaperProps={{ sx: { display: 'flex', flexDirection: 'column' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: '12px', pt: '8px' }}>
          <Button size="small" onClick={() => setOpen(false)}>
            Close
          </Button>
        </Box>
        <Box sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {open && <ContentModelApp />}
        </Box>
      </Dialog>
    </>
  );
}

export default OpenContentModelButton;
