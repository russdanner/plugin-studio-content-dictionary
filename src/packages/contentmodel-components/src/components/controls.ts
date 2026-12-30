/*
 * Content Model Manager - Studio 5 control catalog (all 29 built-in controls)
 * derived from Studio 5's ContentTypeManagement/descriptors/controls.
 *
 * Control-first: choosing a control determines the allowed primitives (and internal
 * OpenSearch suffix). Suffixes are never shown to the user.
 */

export type ControlCategory =
  | 'Text & Content'
  | 'Choice & Boolean'
  | 'Numbers & Dates'
  | 'Media & Files'
  | 'Relations & Structure'
  | 'System & Page';

export type SettingType = 'string' | 'int' | 'boolean' | 'select' | 'range' | 'datasource' | 'multiline';

export interface ControlSetting {
  key: string;
  label: string;
  type: SettingType;
  target: 'properties' | 'constraints';
  defaultValue?: string | number | boolean;
  helperText?: string;
  choices?: { value: string; label: string }[];
}

export interface ControlSpec {
  id: string;
  label: string;
  category: ControlCategory;
  description: string;
  primitives: string[];
  supportsRequired: boolean;
  hasOptions?: boolean;
  hasNodeSelectorConfig?: boolean;
  hasRepeatMembers?: boolean;
  properties: ControlSetting[];
  constraints: ControlSetting[];
}

export const PRIMITIVE_LABELS: Record<string, { label: string; hint: string }> = {
  string: { label: 'Keyword (exact match)', hint: 'Indexed as an exact keyword for filtering and sorting' },
  text: { label: 'Text (full-text search)', hint: 'Tokenized for full-text search' },
  html: { label: 'HTML', hint: 'Rich HTML markup, indexed for full-text search' },
  int: { label: 'Integer', hint: '32-bit whole number' },
  long: { label: 'Long integer', hint: '64-bit whole number' },
  float: { label: 'Float', hint: 'Single-precision decimal number' },
  double: { label: 'Double', hint: 'Double-precision decimal number' },
  boolean: { label: 'Boolean', hint: 'True / false value' },
  date: { label: 'Date & Time', hint: 'ISO date/timestamp' },
  time: { label: 'Time', hint: 'Time of day' },
  object: { label: 'Structured items', hint: 'Nested array or item references' }
};

export const CONTROL_CATEGORIES: ControlCategory[] = [
  'Text & Content',
  'Choice & Boolean',
  'Numbers & Dates',
  'Media & Files',
  'Relations & Structure',
  'System & Page'
];

const readonlyProp: ControlSetting = {
  key: 'readonly',
  label: 'Read Only',
  type: 'boolean',
  target: 'properties',
  defaultValue: false
};

const patternConstraint: ControlSetting = {
  key: 'pattern',
  label: 'Match Pattern (regex)',
  type: 'string',
  target: 'constraints',
  defaultValue: ''
};

const dateTimeCommonProps: ControlSetting[] = [
  { key: 'showDate', label: 'Show Date', type: 'boolean', target: 'properties', defaultValue: true },
  { key: 'showTime', label: 'Show Time', type: 'boolean', target: 'properties', defaultValue: false },
  { key: 'showClear', label: 'Show Clear', type: 'boolean', target: 'properties', defaultValue: false },
  { key: 'showNowLink', label: 'Show Now Link', type: 'boolean', target: 'properties', defaultValue: false },
  { key: 'populate', label: 'Populated', type: 'boolean', target: 'properties', defaultValue: true },
  { key: 'allowPastDate', label: 'Allow Past Date', type: 'boolean', target: 'properties', defaultValue: false },
  { key: 'populateDateExp', label: 'Populate Expression', type: 'string', target: 'properties', defaultValue: 'now', helperText: 'e.g. now, +1d, +1w' },
  { key: 'useCustomTimezone', label: 'Use Custom Timezone', type: 'boolean', target: 'properties', defaultValue: false },
  readonlyProp,
  { key: 'readonlyEdit', label: 'Read Only on Edit', type: 'boolean', target: 'properties', defaultValue: false }
];

export const STUDIO_CONTROLS: ControlSpec[] = [
  {
    id: 'input',
    label: 'Input',
    category: 'Text & Content',
    description: 'Single-line text field',
    primitives: ['string', 'text'],
    supportsRequired: true,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      { key: 'size', label: 'Display Size', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [patternConstraint]
  },
  {
    id: 'textarea',
    label: 'Text Area',
    category: 'Text & Content',
    description: 'Multi-line plain text field',
    primitives: ['text', 'string'],
    supportsRequired: true,
    properties: [
      { key: 'rows', label: 'Rows', type: 'int', target: 'properties', defaultValue: 5 },
      { key: 'cols', label: 'Columns', type: 'int', target: 'properties', defaultValue: 50 },
      { key: 'maxlength', label: 'Maximum Length', type: 'int', target: 'properties', defaultValue: 100000 },
      { key: 'allowResize', label: 'Allow Resize', type: 'boolean', target: 'properties', defaultValue: true },
      readonlyProp,
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [patternConstraint]
  },
  {
    id: 'rte',
    label: 'Rich Text Editor',
    category: 'Text & Content',
    description: 'Formatted HTML editor',
    primitives: ['html'],
    supportsRequired: true,
    properties: [
      { key: 'rteConfiguration', label: 'RTE Configuration', type: 'string', target: 'properties', defaultValue: 'generic' },
      { key: 'height', label: 'Height (px)', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'autoGrow', label: 'Auto Grow', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'enableSpellCheck', label: 'Enable Spell Check', type: 'boolean', target: 'properties', defaultValue: true },
      { key: 'addMedia', label: 'Add Media', type: 'boolean', target: 'properties', defaultValue: true },
      { key: 'imageManager', label: 'Image Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default image data sources' },
      { key: 'videoManager', label: 'Video Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
      { key: 'audioManager', label: 'Audio Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
      { key: 'fileManager', label: 'File Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' }
    ],
    constraints: []
  },
  {
    id: 'input-email',
    label: 'Input - Email',
    category: 'Text & Content',
    description: 'Email address input with validation pattern',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [{ ...patternConstraint, defaultValue: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' }]
  },
  {
    id: 'input-link',
    label: 'Input - Link',
    category: 'Text & Content',
    description: 'URL / link input with validation pattern',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [{ ...patternConstraint, defaultValue: '^(https?://)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(/.*)?$' }]
  },
  {
    id: 'input-phone',
    label: 'Input - Phone',
    category: 'Text & Content',
    description: 'Phone number input with validation pattern',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [{ ...patternConstraint, defaultValue: '^\\+?[0-9\\s\\-()]{7,}$' }]
  },
  {
    id: 'label',
    label: 'Label',
    category: 'Text & Content',
    description: 'Static informational text displayed inside the form',
    primitives: ['string'],
    supportsRequired: false,
    properties: [{ key: 'text', label: 'Label Text', type: 'multiline', target: 'properties', defaultValue: '' }],
    constraints: []
  },
  {
    id: 'colorPicker',
    label: 'Color Picker',
    category: 'Text & Content',
    description: 'Color swatch / hex value picker',
    primitives: ['string'],
    supportsRequired: false,
    properties: [],
    constraints: []
  },
  {
    id: 'uuid',
    label: 'UUID',
    category: 'Text & Content',
    description: 'Auto-generated universally unique identifier',
    primitives: ['string'],
    supportsRequired: false,
    properties: [{ key: 'hidden', label: 'Hidden', type: 'boolean', target: 'properties', defaultValue: false }],
    constraints: []
  },
  {
    id: 'checkbox',
    label: 'Checkbox',
    category: 'Choice & Boolean',
    description: 'Single true/false toggle',
    primitives: ['boolean'],
    supportsRequired: true,
    properties: [readonlyProp],
    constraints: []
  },
  {
    id: 'checkbox-group',
    label: 'Grouped Checkboxes',
    category: 'Choice & Boolean',
    description: 'Multiple checkboxes backed by options or a data source',
    primitives: ['object'],
    supportsRequired: false,
    hasOptions: true,
    properties: [
      { key: 'datasource', label: 'Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to generate a static options data source' },
      { key: 'selectAll', label: 'Show Select All', type: 'boolean', target: 'properties', defaultValue: false },
      {
        key: 'listDirection',
        label: 'List Direction',
        type: 'select',
        target: 'properties',
        defaultValue: 'horizontal',
        choices: [
          { value: 'horizontal', label: 'Horizontal' },
          { value: 'vertical', label: 'Vertical' }
        ]
      },
      readonlyProp
    ],
    constraints: [{ key: 'minSize', label: 'Minimum Selected', type: 'int', target: 'constraints', defaultValue: '' }]
  },
  {
    id: 'dropdown',
    label: 'Dropdown',
    category: 'Choice & Boolean',
    description: 'Single-selection dropdown list',
    primitives: ['string', 'int', 'float'],
    supportsRequired: true,
    hasOptions: true,
    properties: [
      { key: 'datasource', label: 'Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to generate a static options data source' },
      { key: 'emptyvalue', label: 'Allow Empty Value', type: 'boolean', target: 'properties', defaultValue: true },
      readonlyProp
    ],
    constraints: []
  },
  {
    id: 'locale-selector',
    label: 'Locale Selector',
    category: 'Choice & Boolean',
    description: 'Project locale picker',
    primitives: ['string'],
    supportsRequired: true,
    properties: [readonlyProp],
    constraints: []
  },
  {
    id: 'numeric-input',
    label: 'Numeric Input',
    category: 'Numbers & Dates',
    description: 'Integer or decimal number input',
    primitives: ['int', 'long', 'float', 'double'],
    supportsRequired: true,
    properties: [
      { key: 'minValue', label: 'Minimum Value', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'maxValue', label: 'Maximum Value', type: 'int', target: 'properties', defaultValue: '' },
      readonlyProp,
      { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [patternConstraint]
  },
  {
    id: 'date-time',
    label: 'Date / Time',
    category: 'Numbers & Dates',
    description: 'Date and optional time picker',
    primitives: ['date'],
    supportsRequired: true,
    properties: dateTimeCommonProps,
    constraints: []
  },
  {
    id: 'time',
    label: 'Time',
    category: 'Numbers & Dates',
    description: 'Time-of-day picker',
    primitives: ['time'],
    supportsRequired: true,
    properties: [
      { key: 'showClear', label: 'Show Clear', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'showNowLink', label: 'Show Now Link', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'populate', label: 'Populated', type: 'boolean', target: 'properties', defaultValue: true },
      { key: 'populateDateExp', label: 'Populate Expression', type: 'string', target: 'properties', defaultValue: 'now' },
      { key: 'useCustomTimezone', label: 'Use Custom Timezone', type: 'boolean', target: 'properties', defaultValue: false },
      readonlyProp,
      { key: 'readonlyEdit', label: 'Read Only on Edit', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: []
  },
  {
    id: 'expired-date',
    label: 'Expired Date',
    category: 'Numbers & Dates',
    description: 'Content expiration date/time control',
    primitives: ['date'],
    supportsRequired: true,
    properties: dateTimeCommonProps,
    constraints: []
  },
  {
    id: 'image-picker',
    label: 'Image',
    category: 'Media & Files',
    description: 'Image uploader and repository picker',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'width', label: 'Width (px)', type: 'range', target: 'properties', defaultValue: '{ "exact":"", "min":"", "max":"" }' },
      { key: 'height', label: 'Height (px)', type: 'range', target: 'properties', defaultValue: '{ "exact":"", "min":"", "max":"" }' },
      { key: 'thumbnailWidth', label: 'Thumbnail Width', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'thumbnailHeight', label: 'Thumbnail Height', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'imageManager', label: 'Image Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default image data sources' },
      readonlyProp
    ],
    constraints: []
  },
  {
    id: 'video-picker',
    label: 'Video',
    category: 'Media & Files',
    description: 'Video uploader and repository picker',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'videoManager', label: 'Video Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default video data sources' },
      readonlyProp
    ],
    constraints: []
  },
  {
    id: 'transcoded-video-picker',
    label: 'Transcoded Video',
    category: 'Media & Files',
    description: 'Transcoded video asset picker',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'videoManager', label: 'Transcoded Video Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
      readonlyProp
    ],
    constraints: []
  },
  {
    id: 'aws-file-upload',
    label: 'AWS File Upload',
    category: 'Media & Files',
    description: 'Upload files directly to an AWS S3 profile',
    primitives: ['string'],
    supportsRequired: true,
    properties: [{ key: 'profile_id', label: 'Profile ID', type: 'string', target: 'properties', defaultValue: 's3-default' }],
    constraints: []
  },
  {
    id: 'node-selector',
    label: 'Item Selector',
    category: 'Relations & Structure',
    description: 'References to shared or embedded content items',
    primitives: ['object'],
    supportsRequired: false,
    hasNodeSelectorConfig: true,
    properties: [
      { key: 'minSize', label: 'Minimum Size', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'maxSize', label: 'Maximum Size', type: 'int', target: 'properties', defaultValue: '' },
      { key: 'itemManager', label: 'Item Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to auto-generate a data source from allowed types' },
      readonlyProp,
      { key: 'disableFlattening', label: 'Disable Flattening for Search', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'useSingleValueFilename', label: 'Use Single Value Filename (compat)', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'useMVS', label: 'Use Multi-Valued Suffix (compat)', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [{ key: 'allowDuplicates', label: 'Allow Duplicates', type: 'boolean', target: 'constraints', defaultValue: false }]
  },
  {
    id: 'repeat',
    label: 'Repeating Group',
    category: 'Relations & Structure',
    description: 'Repeatable array of nested fields and fragments',
    primitives: ['object'],
    supportsRequired: false,
    hasRepeatMembers: true,
    properties: [
      { key: 'minOccurs', label: 'Minimum Occurrences', type: 'int', target: 'properties', defaultValue: 0 },
      { key: 'maxOccurs', label: 'Maximum Occurrences', type: 'string', target: 'properties', defaultValue: '*', helperText: 'Number or * for unlimited' }
    ],
    constraints: []
  },
  {
    id: 'file-name',
    label: 'File Name',
    category: 'System & Page',
    description: 'Content item filename / URL segment',
    primitives: ['string'],
    supportsRequired: false,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'allowEditWithoutWarning', label: 'Allow Edit Without Warning', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: []
  },
  {
    id: 'auto-filename',
    label: 'Auto Filename',
    category: 'System & Page',
    description: 'Automatically generated UUID filename',
    primitives: ['string'],
    supportsRequired: false,
    properties: [],
    constraints: []
  },
  {
    id: 'internal-name',
    label: 'Internal Name',
    category: 'System & Page',
    description: 'Display title shown in Studio trees and dashboards',
    primitives: ['string'],
    supportsRequired: true,
    properties: [
      { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
      readonlyProp,
      { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
      { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
    ],
    constraints: [patternConstraint]
  },
  {
    id: 'page-nav-order',
    label: 'Page Order',
    category: 'System & Page',
    description: 'Place page in navigation and set sort order',
    primitives: ['float'],
    supportsRequired: true,
    properties: [readonlyProp],
    constraints: []
  },
  {
    id: 'disabled',
    label: 'Disabled',
    category: 'System & Page',
    description: 'Disable content item in delivery',
    primitives: ['boolean'],
    supportsRequired: false,
    properties: [readonlyProp],
    constraints: []
  },
  {
    id: 'forcehttps',
    label: 'Force HTTPS',
    category: 'System & Page',
    description: 'Require HTTPS when serving this page',
    primitives: ['boolean'],
    supportsRequired: false,
    properties: [readonlyProp],
    constraints: []
  }
];

const CONTROL_BY_ID: Record<string, ControlSpec> = Object.fromEntries(STUDIO_CONTROLS.map((c) => [c.id, c]));

export function getControlSpec(controlId: string): ControlSpec {
  return (
    CONTROL_BY_ID[controlId] ?? {
      id: controlId,
      label: controlId,
      category: 'Text & Content',
      description: '',
      primitives: ['string'],
      supportsRequired: true,
      properties: [readonlyProp],
      constraints: []
    }
  );
}

export function defaultPrimitiveForControl(controlId: string): string {
  return getControlSpec(controlId).primitives[0] ?? 'string';
}

export function primitiveLabel(primitiveId: string): string {
  return PRIMITIVE_LABELS[primitiveId]?.label ?? primitiveId;
}