import { useTheme } from '@mui/material';
import { useEffect } from 'react';

/*
 * Loads React Flow's stylesheet the same way the workflow plugin does: the build copies
 * @xyflow/react/dist/style.css next to the bundle as react-flow.css, and a <link> is added once.
 * A small critical block keeps the canvas sized and themed even before the stylesheet arrives.
 */

const STYLES_ID = 'contentmodel-react-flow-styles';
const CRITICAL_ID = 'contentmodel-react-flow-critical';

function criticalCss(canvasBg: string): string {
  return `
.contentmodel-flow-canvas .react-flow { width: 100%; height: 100%; position: relative; overflow: hidden; background: ${canvasBg}; }
.contentmodel-flow-canvas .react-flow__container { position: absolute; width: 100%; height: 100%; top: 0; left: 0; }
.contentmodel-flow-canvas .react-flow__viewport { z-index: 2; pointer-events: none; }
.contentmodel-flow-canvas .react-flow__renderer { position: relative; z-index: 4; }
.contentmodel-flow-canvas .react-flow__pane { z-index: 1; cursor: grab; }
.contentmodel-flow-canvas .react-flow__nodes { pointer-events: none; }
.contentmodel-flow-canvas .react-flow__node { pointer-events: all; cursor: pointer; }
.contentmodel-flow-canvas .react-flow__edges { z-index: 5; }
.contentmodel-flow-canvas .react-flow__edge-path { stroke-width: 2px; }
`;
}

export function useReactFlowStyles(siteId?: string | null) {
  const theme = useTheme();
  useEffect(() => {
    let style = document.getElementById(CRITICAL_ID) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = CRITICAL_ID;
      document.head.appendChild(style);
    }
    style.textContent = criticalCss(theme.palette.background.default);
    // Studio serves plugin files per project from /studio/1/plugin/{siteId}/file/{pluginId}/...
    // (the workflow plugin's stylesheet is requested from that URL; /studio/static-assets/plugins/... returns 404).
    const href = siteId
      ? `/studio/1/plugin/${encodeURIComponent(siteId)}/file/org.rd.plugin.contentmodel/apps/contentmodel/react-flow.css`
      : '/studio/static-assets/plugins/org/rd/plugin/contentmodel/apps/contentmodel/react-flow.css';
    if (!document.getElementById(STYLES_ID)) {
      const link = document.createElement('link');
      link.id = STYLES_ID;
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    }
  }, [siteId, theme.palette.background.default]);
}
