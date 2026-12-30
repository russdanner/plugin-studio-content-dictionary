import { PluginDescriptor } from '@craftercms/studio-ui';
import ContentModelApp from './components/ContentModelApp';
import ContentModelTool from './components/ContentModelTool';
import OpenContentModelButton from './components/OpenContentModelButton';

import { FieldPropertiesControl, LegacyPropertiesControl } from './components/FieldPropertiesControl';

const descriptor = {
  // Studio 5 supports form controls; the local Studio UI typings predate this property.
  locales: undefined,
  scripts: undefined,
  stylesheets: undefined,
  id: 'org.rd.plugin.contentmodel',
  controls: {
    'org.rd.plugin.contentmodel.properties': {
      apiVersion: 1,
      Component: FieldPropertiesControl
    },
    'org.rd.plugin.contentmodel.legacy-properties': {
      apiVersion: 1,
      Component: LegacyPropertiesControl,
      fieldChrome: false
    }
  },
  widgets: {
    'org.rd.plugin.contentmodel.ContentModelTool': ContentModelTool,
    'org.rd.plugin.contentmodel.OpenContentModelButton': OpenContentModelButton,
    'org.rd.plugin.contentmodel.ContentModelApp': ContentModelApp
  }
};

const plugin = descriptor as PluginDescriptor;

export { ContentModelApp, ContentModelTool, OpenContentModelButton };

export default plugin;
