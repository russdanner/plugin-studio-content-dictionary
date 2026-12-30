/* Generated from Studio 5's ContentTypeManagement/descriptors/controls. */
export interface PropertyDescriptor {
  key: string;
  label: string;
  type: string;
  defaultValue?: any;
  description?: string;
  choices?: { value: string; label: string }[];
}

export const STUDIO_PROPERTY_DESCRIPTORS: Record<string, { properties: PropertyDescriptor[]; constraints: PropertyDescriptor[] }> = {
  "auto-filename": {
    "properties": [],
    "constraints": []
  },
  "aws-file-upload": {
    "properties": [
      {
        "key": "profile_id",
        "label": "Profile ID",
        "type": "string",
        "defaultValue": "s3-default"
      }
    ],
    "constraints": []
  },
  "checkbox": {
    "properties": [
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "checkbox-group": {
    "properties": [
      {
        "key": "datasource",
        "label": "Data Source",
        "type": "datasource"
      },
      {
        "key": "selectAll",
        "label": "Show select all",
        "type": "boolean"
      },
      {
        "key": "listDirection",
        "label": "List Direction",
        "type": "select",
        "defaultValue": "[\n\t\t\t\t{\n\t\t\t\t\t\"value\": \"horizontal\",\n\t\t\t\t\t\"label\": \"Horizontal\",\n\t\t\t\t\t\"selected\": true\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\t\"value\": \"vertical\",\n\t\t\t\t\t\"label\": \"Vertical\",\n\t\t\t\t\t\"selected\": false\n\t\t\t\t}\n\t\t\t]",
        "choices": [
          {
            "value": "horizontal",
            "label": "Horizontal"
          },
          {
            "value": "vertical",
            "label": "Vertical"
          }
        ]
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "minSize",
        "label": "Minimum Selected",
        "type": "int",
        "description": "Enter 0 or leave blank for no minimum."
      }
    ]
  },
  "date-time": {
    "properties": [
      {
        "key": "showDate",
        "label": "Show Date",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "showTime",
        "label": "Show Time",
        "type": "boolean",
        "defaultValue": false
      },
      {
        "key": "showClear",
        "label": "Show Clear",
        "type": "boolean"
      },
      {
        "key": "showNowLink",
        "label": "Show Now Link",
        "type": "boolean"
      },
      {
        "key": "populate",
        "label": "Populated",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "allowPastDate",
        "label": "Allow Past Date",
        "type": "boolean"
      },
      {
        "key": "populateDateExp",
        "label": "Populate Expression",
        "type": "date-time-expression-input",
        "defaultValue": "now"
      },
      {
        "key": "useCustomTimezone",
        "label": "Use Custom Timezone",
        "type": "boolean"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "readonlyEdit",
        "label": "Read Only on Edit",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "disabled": {
    "properties": [
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "dropdown": {
    "properties": [
      {
        "key": "datasource",
        "label": "Data Source",
        "type": "datasource"
      },
      {
        "key": "emptyvalue",
        "label": "Allow Empty Value",
        "type": "boolean"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "file-name": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "allowEditWithoutWarning",
        "label": "Allow Edit Without Warning",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "forcehttps": {
    "properties": [
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "image-picker": {
    "properties": [
      {
        "key": "width",
        "label": "Width",
        "type": "range",
        "defaultValue": "{ \"exact\": \"\", \"min\": \"\", \"max\": \"\" }"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "range",
        "defaultValue": "{ \"exact\": \"\", \"min\": \"\", \"max\": \"\" }"
      },
      {
        "key": "thumbnailWidth",
        "label": "Thumbnail Width",
        "type": "int"
      },
      {
        "key": "thumbnailHeight",
        "label": "Thumbnail Height",
        "type": "int"
      },
      {
        "key": "imageManager",
        "label": "Data Source",
        "type": "datasource"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "input": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenize",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string",
        "defaultValue": ""
      }
    ]
  },
  "internal-name": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenize",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string",
        "defaultValue": ""
      }
    ]
  },
  "label": {
    "properties": [
      {
        "key": "text",
        "label": "Text",
        "type": "multiline"
      }
    ],
    "constraints": []
  },
  "locale-selector": {
    "properties": [
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "node-selector": {
    "properties": [
      {
        "key": "minSize",
        "label": "Minimum Size",
        "type": "int"
      },
      {
        "key": "maxSize",
        "label": "Maximum Size",
        "type": "int",
        "description": "Leave blank for no maximum. The value must be an integer of 1 or more."
      },
      {
        "key": "itemManager",
        "label": "Item Manager",
        "type": "datasource"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "disableFlattening",
        "label": "Disable Flattening for Search",
        "type": "boolean"
      },
      {
        "key": "useSingleValueFilename",
        "label": "Use single value filename (backward compat)",
        "type": "boolean"
      },
      {
        "key": "useMVS",
        "label": "Use _mvs postfix (backward compat)",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "allowDuplicates",
        "label": "Allow Duplicates",
        "type": "boolean"
      }
    ]
  },
  "numeric-input": {
    "properties": [
      {
        "key": "maxValue",
        "label": "Maximum Value",
        "type": "int"
      },
      {
        "key": "minValue",
        "label": "Minimum Value",
        "type": "int"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenize",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string"
      }
    ]
  },
  "page-nav-order": {
    "properties": [
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "repeat": {
    "properties": [
      {
        "key": "minOccurs",
        "label": "Minimum Occurrences",
        "type": "int",
        "defaultValue": 0,
        "description": "Enter 0 or leave blank for no minimum."
      },
      {
        "key": "maxOccurs",
        "label": "Maximum Occurrences",
        "type": "string",
        "defaultValue": "*",
        "description": "Use '*' or leave blank for no maximum. Any other value must be an integer of 1 or more."
      }
    ],
    "constraints": []
  },
  "rte": {
    "properties": [
      {
        "key": "height",
        "label": "Height",
        "type": "int"
      },
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int"
      },
      {
        "key": "autoGrow",
        "label": "Auto Grow",
        "type": "boolean"
      },
      {
        "key": "enableSpellCheck",
        "label": "Enable Spell Check",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "rteConfiguration",
        "label": "RTE Configuration",
        "type": "string",
        "defaultValue": "generic"
      },
      {
        "key": "imageManager",
        "label": "Image Manager",
        "type": "datasource"
      },
      {
        "key": "videoManager",
        "label": "Video Manager",
        "type": "datasource"
      },
      {
        "key": "audioManager",
        "label": "Audio Manager",
        "type": "datasource"
      },
      {
        "key": "fileManager",
        "label": "File Manager",
        "type": "datasource"
      },
      {
        "key": "addMedia",
        "label": "Add Media",
        "type": "boolean",
        "defaultValue": true
      }
    ],
    "constraints": []
  },
  "textarea": {
    "properties": [
      {
        "key": "rows",
        "label": "Rows",
        "type": "int",
        "defaultValue": 5
      },
      {
        "key": "maxlength",
        "label": "Maximum Length",
        "type": "int",
        "defaultValue": 100000
      },
      {
        "key": "allowResize",
        "label": "Allow Resize",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "time": {
    "properties": [
      {
        "key": "showClear",
        "label": "Show Clear",
        "type": "boolean"
      },
      {
        "key": "showNowLink",
        "label": "Show Now Link",
        "type": "boolean"
      },
      {
        "key": "populate",
        "label": "Populated",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "populateDateExp",
        "label": "Populate Expression",
        "type": "date-time-expression-input",
        "defaultValue": "now"
      },
      {
        "key": "useCustomTimezone",
        "label": "Use Custom Timezone",
        "type": "boolean"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "readonlyEdit",
        "label": "Read Only on Edit",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "transcoded-video-picker": {
    "properties": [
      {
        "key": "videoManager",
        "label": "Data Source",
        "type": "datasource"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "uuid": {
    "properties": [
      {
        "key": "hidden",
        "label": "Hidden",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "video-picker": {
    "properties": [
      {
        "key": "videoManager",
        "label": "Data Source",
        "type": "datasource"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "colorPicker": {
    "properties": [],
    "constraints": []
  },
  "expired-date": {
    "properties": [
      {
        "key": "showDate",
        "label": "Show Date",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "showTime",
        "label": "Show Time",
        "type": "boolean",
        "defaultValue": false
      },
      {
        "key": "showClear",
        "label": "Show Clear",
        "type": "boolean"
      },
      {
        "key": "showNowLink",
        "label": "Show Now Link",
        "type": "boolean"
      },
      {
        "key": "populate",
        "label": "Populated",
        "type": "boolean",
        "defaultValue": true
      },
      {
        "key": "allowPastDate",
        "label": "Allow Past Date",
        "type": "boolean",
        "defaultValue": false
      },
      {
        "key": "populateDateExp",
        "label": "Populate Expression",
        "type": "date-time-expression-input",
        "defaultValue": "now"
      },
      {
        "key": "useCustomTimezone",
        "label": "Use Custom Timezone",
        "type": "boolean"
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "readonlyEdit",
        "label": "Read Only on Edit",
        "type": "boolean"
      }
    ],
    "constraints": []
  },
  "input-email": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenized",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string",
        "defaultValue": "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
      }
    ]
  },
  "input-link": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenized",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string",
        "defaultValue": "^(https?://)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(/\\S*)?$"
      }
    ]
  },
  "input-phone": {
    "properties": [
      {
        "key": "maxlength",
        "label": "Max Length",
        "type": "int",
        "defaultValue": 50
      },
      {
        "key": "readonly",
        "label": "Read Only",
        "type": "boolean"
      },
      {
        "key": "tokenized",
        "label": "Tokenize for Indexing",
        "type": "boolean"
      },
      {
        "key": "escapeContent",
        "label": "Escape Content",
        "type": "boolean"
      }
    ],
    "constraints": [
      {
        "key": "pattern",
        "label": "Match Pattern",
        "type": "string",
        "defaultValue": "^\\+?[0-9\\s\\-()]{7,20}$"
      }
    ]
  }
};

export function getPropertyDescriptors(control: string) {
  return Object.prototype.hasOwnProperty.call(STUDIO_PROPERTY_DESCRIPTORS, control)
    ? STUDIO_PROPERTY_DESCRIPTORS[control]
    : { properties: [] as PropertyDescriptor[], constraints: [] as PropertyDescriptor[] };
}
