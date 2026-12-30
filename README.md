# Content Model Manager

Content Model Manager is a CrafterCMS Studio 5 plugin (`org.rd.plugin.contentmodel`) that makes one Studio project the central manager for a content model shared across multiple projects on the same Studio.

- **Field library:** define reusable fields once. Each field's data type maps to an OpenSearch type and determines the field's ID suffix.
- **Types:** build pages and components only from library fields, creating a new library field first when needed.
- **Diagram:** see how content types reference each other and open a type directly from the diagram.
- **Import:** bring in existing content types from other projects, merging different definitions of the same field into one best-fit library field with per-type overrides.
- **Publish:** copy types, together with the types and data sources they depend on, to other projects.
- **Automatic regeneration:** changing a field regenerates every managed form definition that uses it in the central project.

Fields, types and distribution records are stored as content items under `/site/content-model/` in the central project. The plugin generates standard Studio 5 `form-definition.xml` files. Studio's own content type editor remains available.

The app has three tabs: **Fields**, **Types** and **Diagram**. **Import** and **Publish** are buttons above the tabs and open dialogs.

## Requirements

- CrafterCMS 5.x Studio (community or enterprise edition).
- A central project on the same Studio as the projects you import from and publish to.
- Studio administrator access to install the plugin. The directory containing the plugin must be readable by the Studio server.
- Members of the central project can view the model. System administrators and administrators of the central project can edit it. Publishing to another project also requires administrator rights in that project.
- Only to build from source: Node.js and Yarn 3 (the repository includes its Yarn release).

Target projects do not need the plugin installed; they receive ordinary form definitions.

## Installation

Clone the repository onto the Studio server. The built UI is included, so you do not need to build it to install.

```bash
git clone https://github.com/russdanner/plugin-studio-content-dictionary.git
```

### 1. Copy the plugin into the central project

Use Studio's marketplace copy API. `{siteId}` is the central project, and `path` is the absolute path of the checkout on the Studio server:

```http
POST /studio/api/2/marketplace/{siteId}/copy
Authorization: Bearer <Studio API token>
Content-Type: application/json

{"path": "<local checkout path>"}
```

For example:

```bash
curl -X POST "http://localhost:8080/studio/api/2/marketplace/content-dictionary/copy" \
  -H "Authorization: Bearer $STUDIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"path": "/opt/plugins/plugin-studio-content-dictionary"}'
```

Alternatively, use crafter-cli with an environment configured through `add-environment`:

```bash
crafter-cli copy-plugin -e local -s content-dictionary --path /opt/plugins/plugin-studio-content-dictionary
```

Use this API or the CLI for updates as well. Copying through Studio commits the plugin files to the project; do not copy them directly into the project's sandbox on disk.

### 2. Reload the plugin scripts

```http
GET /studio/api/2/plugin/{siteId}/script/reload
Authorization: Bearer <Studio API token>
```

### 3. Register model items as components

In the central project's **Project Tools → Configuration → Site Configuration** (`/config/studio/site-config.xml`), add the following pattern inside the existing `<pattern-group name="component">`. This makes Studio treat fields, types and distribution records as components, so they open in Studio's editor.

```xml
<pattern-group name="component">
    <!-- existing component patterns -->
    <pattern>/site/content-model/([^&lt;]+)\.xml</pattern>
</pattern-group>
```

### 4. Add the plugin to Studio's navigation

The copy API and `copy-plugin` do not apply the navigation entries in `craftercms-plugin.yaml`. In the central project's **Project Tools → Configuration → User Interface Configuration** (`/config/studio/ui.xml`), add the entries from [`authoring/config/studio/ui-content-model.append.xml`](authoring/config/studio/ui-content-model.append.xml):

1. **Project Tools:** inside `<reference id="craftercms.siteTools"><tools>`, add:

   ```xml
   <tool>
       <title id="contentmodel.tool.title" defaultMessage="Content Model Manager"/>
       <icon id="@mui/icons-material/AccountTreeRounded"/>
       <url>content-model</url>
       <widget id="org.rd.plugin.contentmodel.ContentModelTool">
           <plugin id="org.rd.plugin.contentmodel" type="apps" name="contentmodel" file="index.js"/>
       </widget>
   </tool>
   ```

2. **Sidebar:** inside the `<widgets>` element of `craftercms.components.ToolsPanel`, add:

   ```xml
   <widget id="org.rd.plugin.contentmodel.OpenContentModelButton">
       <plugin id="org.rd.plugin.contentmodel" type="apps" name="contentmodel" file="index.js"/>
   </widget>
   ```

That file also contains an optional commented-out sidebar layout for the central project: the Content Model entry followed by **Fields** and **Types** trees over `/site/content-model/fields` and `/site/content-model/types`, while keeping Static Assets and Project Tools.

Reload Studio and open **Project Tools → Content Model Manager**, or click **Content Model** in the sidebar to open it full screen. The direct Project Tools URL is `/studio/#!/site/{siteId}/content-model`.

## Usage

### Sidebar

![Content Model sidebar with Fields and Types trees](docs/screenshots/sidebar.png)

In the central project, the optional sidebar layout puts **Content Model** at the top, followed by the **Fields** and **Types** trees. Click **Content Model** to open the manager, or expand a tree to edit individual model items.

### Data types

Every field has a data type (primitive). The plugin appends the corresponding suffix to the field ID. System fields such as `file-name`, `internal-name` and `disabled` have no suffix.

| Data type | Suffix | OpenSearch type | Typical controls |
| --- | --- | --- | --- |
| string | `_s` | keyword | input, dropdown, image picker, video picker |
| text | `_t` | text | input, textarea |
| html | `_html` | text | rich text editor |
| int | `_i` | integer | numeric input |
| long | `_l` | long | numeric input |
| float | `_f` | float | numeric input |
| double | `_d` | double | numeric input |
| boolean | `_b` | boolean | checkbox |
| date | `_dt` | date | date-time |
| time | `_to` | date | time |
| object | `_o` | object / nested items | repeat group, node selector |

### Fields

![Fields tab](docs/screenshots/fields.png)

The **Fields** tab lists the shared field library. Use the search box to find a field. The table shows each field's ID, postfix, label, control, data type and version.

- Click **New field** to create a field. Choose the control first: the control determines the data type and shows that control's settings. Enter the field ID without a suffix; the plugin adds it. A field ID cannot be changed after the field is created.
- For item selectors, specify the allowed content types and whether items are shared or embedded. Repeat groups contain a list of member fields. Dropdowns can define static options. Item selectors and repeat groups are stored as arrays.
- Click a field row to edit the field in Studio's content form.
- Saving a field regenerates the affected managed types in the central project. The same happens through the field content type's lifecycle script when you edit a field elsewhere in Studio, such as from the sidebar.
- A field cannot be deleted while a type uses it.

![New Field dialog](docs/screenshots/new-field.png)

Changes regenerate forms only in the central project. To update other projects, use **Publish**.

#### Where used

The **Where used** switch on the Fields tab shows or hides the **Used in** column, which lists the types that use each field. It is off by default, and usage is loaded only when you turn it on. The browser remembers your choice.

![Fields tab with Where used enabled](docs/screenshots/fields-where-used.png)

### Properties panel

![Editing a field in Studio's form with the properties panel](docs/screenshots/field-editor.png)

The properties panel presents the selected control's settings as named inputs: text fields, numbers, switches and dropdowns, with default values. Change the control and the panel changes to match. Constraints, such as whether a field is required, are edited alongside the properties.

The same panel appears in the **New field** dialog, in Studio's form for a library field, and in the **Types** builder for per-type overrides. Settings that the panel does not recognize, including those of custom controls, are shown as name/value rows. The built-in settings come from Studio 5's control descriptors that were used when the plugin was built.

### Types

![Types tab with a content type and its field properties](docs/screenshots/types.png)

The **Types** tab lists content types on the left and opens the selected type in a builder modeled on Studio's content type builder.

1. Click **New**, or select an existing type.
2. Set the content type ID (`/page/name` or `/component/name`) and its basic properties, such as description, display template and whether it is previewable.
3. Add sections and click **Add Field** to pick fields from the library. If the field you need does not exist, create it there; it is saved to the library and then added to the type.
4. Drag fields or use the move controls to reorder them or move them between sections.
5. Select a field in the type to set overrides for that type only, such as required/optional, control, label, help text, default value or variable name. Use **Reset** to return to the library definition.
6. Click **Save** to generate the type's `form-definition.xml`.

Use **View XML** to inspect the generated form definition and **Regenerate** to rebuild it. The first section receives `file-name` and `internal-name` unless the type already includes them.

The **Where published** table shows which other projects have the selected type and the status of each copy: managed and up to date, outdated, changed by hand, missing, or unmanaged. A project that the type was imported from is shown as **Source**.

Generated forms begin with a `Generated by Content Model Manager` comment. A form without that marker is unmanaged and is not overwritten by regeneration.

### Diagram

![Diagram tab with colored types and connections](docs/screenshots/diagram.png)

![Diagram tab with Show fields enabled](docs/screenshots/diagram-fields.png)

The **Diagram** tab draws content types and the references between them through node selectors and embedded items. Types are grouped into **Pages**, **Components** and **Taxonomy**, and large groups are split into additional columns. Lines leave the right side of a type and enter the left side of the type it references.

- Each type has its own color, and the lines starting from that type use the same color. External types are gray.
- Turn on **Show fields** to display each type's fields.
- Scroll, pan and zoom to navigate, or click **Fit** to fit the diagram to the view.
- Click a type to open it in the **Types** builder.

### Import

![Import dialog with a source project and its content types](docs/screenshots/import.png)

Click **Import** to bring existing content types into the central library.

1. Choose a source project on the same Studio and select its content types. The source project is read only and is not changed. If the selected types reference other types in that project, the dialog lists those dependencies so you can include them.
2. Review the preview. Fields are marked as new, matching, updated (limits raised) or merged.
3. For existing types, choose whether to import under a new type ID or overwrite the existing type.
4. Confirm the import. The plugin saves the fields and types and reports post-import validation.

When definitions of the same field differ, the import builds one best-fit library field:

- Maximum limits and sizes keep the largest value; minimums keep the smallest.
- The allowed types of item selectors are combined.
- The most common control and data type are used, choosing the more capable control when controls are incompatible.
- The library field is optional unless every type requires it.
- Differences that a particular type needs, such as required status, control, data source or variable name, are stored as overrides on that type.

`auto-filename` and `file-name` are treated as the same field: the library keeps `file-name`, and a type can override its control. Field IDs that differ only in letter case map to one library field, preserving each type's original variable name as an override. Choose **Import as new field** if you want a separate field instead, or **Do not import (skip)**.

### Publish

![Publish dialog with types and target projects](docs/screenshots/publish.png)

Click **Publish** to copy types to other projects.

1. Select the types and the target projects. The dialog shows which projects already have each type.
2. Review the dependency closure and the differences. Publishing includes, recursively, every managed type referenced by the selected types. Referenced types that are not managed by this plugin are listed as external and are not copied.
3. Push the changes to the target projects' sandboxes.

For each file, the review shows whether it will be created, updated or left unchanged. If a target file was changed by hand after it was published (drift), or an existing target file was not created by this plugin (unmanaged), the file is skipped unless you choose **Overwrite anyway**.

Publishing here writes content type definitions into the target projects. The plugin never deletes files from a target project. If a previously distributed type is removed from the central model, it is listed as removed and left in place.

### Notes

Fragments are currently disabled. Their code remains in the repository, but fragments do not appear in the UI and imports do not create them. See [`docs/SPEC.md`](docs/SPEC.md) for the design and the plugin's REST API.

## Building from source

```bash
cd src
yarn
yarn dist
```

The build writes the UI bundle and stylesheet to `authoring/static-assets/plugins/org/rd/plugin/contentmodel/apps/contentmodel/`. To type-check the UI, run:

```bash
cd src
yarn workspace contentmodel-components exec tsc --noEmit -p .
```

Commit the rebuilt files under `authoring/static-assets/`, then reinstall the plugin and reload its scripts.

## Repository layout

```text
craftercms-plugin.yaml                  Plugin descriptor and navigation entries
authoring/
  config/studio/
    ui-content-model.append.xml         ui.xml entries for Project Tools and the sidebar
  content-types/component/plugins/org/rd/plugin/contentmodel/
    field/                              Library field form and lifecycle script
    type/                               Content type form
    distribution/                       Distribution record form
    fragment/                           Fragment form (fragments are disabled)
  scripts/
    classes/plugins/org/rd/plugin/contentmodel/
      ContentModelEngine.groovy         Model logic, generation, import merging
      ContentModelSupport.groovy        Integration with Studio services
      XmlLite.groovy                    XML parsing helpers
    rest/plugins/org/rd/plugin/contentmodel/
      content-model.get.groovy          Read API
      content-model.post.groovy         Write API
  static-assets/plugins/org/rd/plugin/contentmodel/apps/contentmodel/
                                        Built UI bundle and stylesheet
src/
  packages/contentmodel-components/     React and TypeScript source of the UI
  .yarn/                                Yarn release and plugins
docs/
  SPEC.md                               Design specification
  screenshots/                          Screenshots used in this README
test/
  EngineTest.groovy                     Offline sanity checks
LICENSE                                 MIT license
```

## License

[MIT](LICENSE)
