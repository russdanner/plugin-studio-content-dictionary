# Content Model Manager — Specification

Plugin id: `org.rd.plugin.contentmodel` · Studio 5 · installed into one **central project** that manages the content model for other projects.

## 1. Goals

- Define content models once, centrally: primitives → fields → fragments → types.
- Keep every field identical everywhere it is used. Editing a field (or a fragment at any depth) regenerates every affected form definition.
- Generate ordinary Studio 5 `form-definition.xml` files, so Studio forms, Engine and search keep working unchanged.
- Copy types, with everything they depend on, from the central project into other projects on the same Studio, with drift detection and without ever deleting anything in a target.
- Show the model per type (builder) and as a diagram of type and fragment relationships.

Out of scope for v1: importing existing project types (field definitions can conflict between types today), targets on other Studio servers, and automatic deletion in targets.

## 2. Concepts

| Concept | Meaning |
| --- | --- |
| Primitive | The data kind of a field: string, text, html, int, long, float, double, boolean, date, time, object. Decides the field-ID suffix and the OpenSearch type. |
| Field | A reusable definition: immutable id (without suffix), label, description, help, primitive, control, default, required, constraints, control properties. Node selectors record allowed types and item mode (shared / embedded / both). Repeat groups hold members. |
| Fragment | A named, reusable ordered list of fields and fragments. Fragments can contain fragments. |
| Type | A form definition made only of existing fields and fragments, arranged in sections. |
| Distribution | A record of what was copied to a target project: files, model versions, fingerprints, time and user. |

## 3. Storage layout

All model records are **content items** in the central project, so they get history, versioning and workflow:

```
/site/content-model/fields/<fieldId>.xml
/site/content-model/fragments/<fragmentId>.xml
/site/content-model/types/<page|component>-<name>.xml
/site/content-model/distributions/<targetSiteId>.xml
```

The plugin ships four component content types. Marketplace copy maps `authoring/content-types/component` to `config/studio/content-types/component`, under `plugins/<plugin path>`:

```
/config/studio/content-types/component/plugins/org/rd/plugin/contentmodel/field/form-definition.xml
/config/studio/content-types/component/plugins/org/rd/plugin/contentmodel/fragment/form-definition.xml
/config/studio/content-types/component/plugins/org/rd/plugin/contentmodel/type/form-definition.xml
/config/studio/content-types/component/plugins/org/rd/plugin/contentmodel/distribution/form-definition.xml
```

Content types: `/component/plugins/org/rd/plugin/contentmodel/{field|fragment|type|distribution}`. Each is limited by `paths/includes` to `^/site/content-model/.*`.

Generated output in the central project and in targets:

```
/config/studio/content-types/<page|component>/<name>/form-definition.xml
```

### 3.1 Content-item shapes

Field:

```xml
<component>
  <content-type>/component/plugins/org/rd/plugin/contentmodel/field</content-type>
  ...standard component header (objectId, file-name, internal-name, dates)...
  <fieldId_s>title</fieldId_s>
  <label_s>Title</label_s>
  <description_t/>
  <help_t/>
  <primitive_s>text</primitive_s>
  <control_s>input</control_s>
  <xmlId_s>title_t</xmlId_s>
  <defaultValue_s/>
  <required_b>true</required_b>
  <constraints_s>{"maxLength":"100"}</constraints_s>
  <properties_s>{}</properties_s>
  <allowedTypes_o item-list="true"/>
  <itemMode_s/>
  <repoPath_s/>
  <options_o item-list="true"/>
  <members_o item-list="true"/>   <!-- repeat groups only -->
  <modelVersion_i>1</modelVersion_i>
</component>
```

Fragment: `fragmentId_s`, `label_s`, `description_t`, `members_o` (`item/kind_s` = field|fragment, `item/ref_s`), `modelVersion_i`.

Type: `typeId_s` (`/page/article`), `label_s`, `description_t`, `objectType_s`, `previewable_b`, `displayTemplate_s`, `quickCreate_b`, `quickCreatePath_s`, `mergeStrategy_s`, `sections_o` (`item/title_s`, `item/description_t`, `item/members_o`), `modelVersion_i`.

Distribution: `targetSite_s`, `lastPush_dt`, `files_o` (`item/kind_s`, `typeId_s`, `path_s`, `fingerprint_s` = SHA-256 of the written file, `modelVersion_i`, `pushedAt_dt`, `pushedBy_s`).

Members are stored as repeat groups so the records stay readable in Studio's own forms, but the plugin UI is the intended editor.

## 4. Primitives, suffixes and OpenSearch

Sources: `studio-ui/ui/app/src/components/ContentTypeManagement/suffixesMap.ts` (suffix meanings) and `search/crafter-search-opensearch/src/main/resources/crafter/opensearch/default-mapping.json` (dynamic templates).

| Primitive | Suffix | OpenSearch type (dynamic template) | Controls |
| --- | --- | --- | --- |
| string | `_s` | keyword (`.+_(s\|ss\|smv\|mvs)$`) | input, dropdown, image-picker, video-picker |
| text | `_t` | text (`.+_(t\|txt\|en\|html)$`) | input, textarea |
| html | `_html` | text | rte |
| int | `_i` | integer | numeric-input |
| long | `_l` | long | numeric-input |
| float | `_f` | float | numeric-input |
| double | `_d` | double | numeric-input |
| boolean | `_b` | boolean | checkbox |
| date | `_dt` | date | date-time |
| time | `_to` | date | time |
| object (arrays) | `_o` | object / nested items | repeat, node-selector (shared or embedded) |

The tool adds the suffix. Field ids are stored without it and may not end in a known suffix. System ids (`file-name`, `internal-name`, `disabled`) get no suffix. `_pt` (geo point) is listed in the mapping but has no Studio control in the surveyed projects, so it is left out of v1.

## 5. Studio 5 findings (source references)

- **`config.xml` no longer exists for content types in Studio 5.** The upgrade `studio/src/main/resources/crafter/studio/upgrade/5.0.x/content-type/content-type-merge-v5.0.0.2.xslt` copies `previewable`, `paths`, `delete-dependencies`, `copy-dependencies` and `allowed-roles` from `config.xml` into `form-definition.xml`, and `ContentTypeConfigMergeUpgrader` deletes `config.xml` (`upgrade/pipelines.yaml`: "Merge content type config.xml into form-definition.xml and remove config.xml files"). `ContentTypeServiceInternalImpl.loadContentType` reads only `form-definition.xml` and maps it with Jackson onto `model/contentType/ContentType.java`, which reads `previewable`, `paths` and `allowed-roles` from it. **Decision:** the build step generates `form-definition.xml` only, including `previewable`. Generating a `config.xml` would recreate a file Studio 5 removed.
- Form definition top-level elements seen across 462 real files in local projects: `title, description, objectType, content-type, imageThumbnail, quickCreate, quickCreatePath, properties (display-template, no-template-required, merge-strategy), sections, datasources, previewable, noThumbnail, paths, controller, copy-dependencies, delete-dependencies`.
- Node selectors point at a datasource through `itemManager`. Shared content uses `shared-content`; embedded or mixed uses `components` (`allowShared`, `allowEmbedded`, `contentTypes`). Studio 5 also has an `embedded-content` datasource descriptor (`studio-ui/.../descriptors/dataSources/embeddedContent.ts`, property `contentType`), which the generator uses for embedded-only selectors with exactly one allowed type.
- Repeat groups hold nested `<fields>` and have no `defaultValue`.
- Plugin content types are installed from `authoring/content-types/component` (`studio-config.yaml` `studio.marketplace.plugin.mapping`), e.g. `/component/plugins/org/rd/plugin/hubspot/hubspotform`.
- `POST /studio/api/2/configuration/{siteId}/write_configuration` takes `{module, path, environment, content}`; `path` is relative to `/config/{module}`. The server-side equivalent used by the plugin scripts is `configurationService.writeConfiguration(siteId, 'studio', path, null, stream)`, which validates XML and writes through `contentService`.
- Content items are written with `contentService.write(siteId, path, stream, comment)` (same service as `POST /studio/api/2/content/{siteId}`).
- Plugin copy: `POST /studio/api/2/marketplace/{siteId}/copy` with `{path}`. It copies plugin files and commits, but does **not** apply `installation` wiring, so `ui.xml` is edited separately.
- Type builder UI: `studio-ui/ui/app/src/components/ContentTypeManagement/` — `components/EditTypeViewLayout.tsx` (toolbar with back, title, Save, options menu View XML / Diff / History), `components/Layout.tsx` (main canvas plus right drawer for properties, drawer when width ≥ 900), `components/EditTypeView.tsx`, `descriptors/`.

## 6. Generation rules

1. Flatten each section's members in order. A fragment is replaced by its members, recursively, in order.
2. A repeat group field is emitted as `repeat` with nested `<fields>` from its members (fragments inside repeats are flattened too).
3. The first section gets `file-name` and `internal-name` (required) unless the type lists them.
4. Field XML id = id + suffix from the primitive.
5. Label → `title`, description → `description`, help → `help`, default → `defaultValue`, required → constraint `required`.
6. Constraints: `maxLength` → property `maxlength`; `pattern` → constraint `pattern`; numeric `min`/`max` → `minValue`/`maxValue`; node selector `minSize`/`maxSize`; repeat `minOccurs`/`maxOccurs`.
7. Datasources are generated per field: `<fieldId>-shared` (shared-content), `<fieldId>-embedded` (embedded-content), `<fieldId>-components` (components), `<fieldId>-options` (key-value-list for dropdown). Image pickers and RTEs share `cm-upload-images` and `cm-existing-images`; video pickers use `cm-upload-videos` and `cm-existing-videos`.
8. Node selector allowed types are written to the datasource `contentTypes` (components) or `type` (shared-content, single type) and to the field property `contentTypes`.
9. The file starts with a marker comment `Generated by Content Model Manager`. A form definition without that marker is treated as unmanaged and is never overwritten by regeneration.
10. `previewable` comes from the type record.

Example (excerpt of a generated `/page/article`):

```xml
<form>
	<title>Article</title>
	<objectType>page</objectType>
	<content-type>/page/article</content-type>
	<sections>
		<section>
			<title>Page Properties</title>
			<fields>
				<field><type>file-name</type><id>file-name</id>...</field>
				<field><type>input</type><id>internal-name</id>...</field>
				<field><type>input</type><id>title_t</id><title>Title</title>...</field>
				<field><type>node-selector</type><id>header_o</id>...<property><name>itemManager</name><value>header-shared</value></property>...</field>
			</fields>
		</section>
		<section>
			<title>Content</title>
			<fields>
				<field>
					<type>repeat</type><id>sections_o</id>
					<fields>
						<field><type>input</type><id>metaTitle_s</id>...</field>
						<field><type>rte</type><id>body_html</id>...</field>
					</fields>
				</field>
			</fields>
		</section>
	</sections>
	<datasources>...</datasources>
	<previewable>true</previewable>
</form>
```

## 7. Nesting and validation rules

- **Cycles:** a fragment may not contain itself, directly or through other fragments or repeat groups. The error shows the chain, e.g. `Fragment cycle: a > b > c > a.` Repeat groups containing themselves through fragments are reported the same way.
- **Flattening:** fragments are flattened in order when building.
- **Duplicates:** the same field reached twice in one type, within the same namespace, is an error, and the message lists both paths. Each repeat group starts its own namespace, because repeat items are separate nodes in content XML; the same field may appear once at the top level and once inside a repeat.
- **References:** missing fields or fragments are errors. Allowed types that are not managed here are warnings (they are reported as external dependencies when publishing).
- **Definitions:** field ids match `^[a-z][a-zA-Z0-9]*$`; type ids match `^/(page|component)/...`; the control must be allowed for the primitive; node selectors need at least one allowed type; repeat groups need at least one member; regex patterns must compile.
- **Immutable ids:** field, fragment and type ids cannot change after creation (the UI disables them when editing).
- A save is refused (HTTP 409) if it introduces a new error compared with the stored model.

## 8. Propagation

- Saving a field or fragment first runs with `confirm=false`: the response lists affected types, the fragments and repeat groups it passes through, the paths inside each type, and the target projects that received affected types. With `confirm=true` the item is saved and every affected type's form definition is regenerated in the central project.
- Saving a type regenerates that type.
- Target projects are **not** updated automatically. The impact response lists them; the Publish view offers pushing updates to all or selected targets after reviewing the diff.

## 9. Publish and dependencies

1. The user picks types and target projects (other projects the user belongs to, same Studio).
2. **Closure:** start from the selected types; follow node selector allowed types to managed types, recursively. Collect the fragments used (at any depth, including inside repeats), the fields, and the datasources those fields need. Allowed types that are not managed are listed as external and are not copied.
3. **Plan (diff):** for each target and each type in the closure, compare the target's current file with the generated XML: `create`, `update` or `unchanged`, with a line diff. Nothing is written.
4. **Drift:** if a distribution record exists for the file and the target file's SHA-256 differs from the recorded fingerprint, the file is flagged as drift. If the file exists but no record exists, it is flagged unmanaged. Both are skipped unless the user explicitly chooses "Overwrite anyway" for that file.
5. **Push:** after review, files are written straight into the target sandbox through `configurationService.writeConfiguration` (the service behind `write_configuration`). The user must be admin in the target.
6. **Record:** the distribution item for the target in the central project is updated with each file's type, path, fingerprint, model version, time and user.
7. **Never delete:** nothing is deleted in a target. Types that were distributed earlier but removed from the model are listed as "removed from model · left in place", with the number of content items of that type in the target (`contentTypeService.getContentTypeUsage`). Deleting a field or fragment in the central project is refused while it is used.


## 9b. Import from other projects & collision rules

1. **Source selection (read-only):** Pick any accessible project in the same Studio and one or more of its content types discovered under `/config/studio/content-types/**/form-definition.xml`. The source project is never modified.
2. **Parsing:** Each `form-definition.xml` is parsed into proposed fields, repeat groups with child fields, node-selector `allowedTypes` (from both field properties and datasources), sections, and field order using the same control-first mapping and automatic suffix stripping as the New Field dialog. Fragments are not inferred on import; fields are placed into the type directly.
3. **Preview before saving — field collision rules:** Every proposed field is compared against the central library and classified as:
   - **New:** not in the library yet; will be created on save.
   - **Match:** a library field with the same id exists and is semantically equivalent (same control, primitive, required flag, non-default properties/constraints, allowed types, and repeat members; cosmetic differences such as whitespace, property order, `false` vs empty are ignored, and **differences in `size` and `maxlength` are NOT conflicts**). When fields differ only in `size` or `maxlength`, they merge into one shared library field using the largest value seen; if an incoming field has a larger `maxlength` or `size` than an existing library field, the preview marks it **Updated (raise limits)** and raises the library field (regenerating affected types). The existing library field is reused.
   - **Conflict:** same id, different definition. Shown with an error badge and a side-by-side table of differing attributes. **Skipped by default** (not imported). The user may choose **"Import as new field"** with an editable, uniqueness-validated new field ID/variable name and label; the imported type then references the renamed field, and the UI warns that the generated form will use the new variable name while existing content in the source project stores data under the old name.
4. **Referenced type dependencies:** Any `node-selector` `allowedTypes` not yet in the library are surfaced as dependencies and can be included in the same import run with one click when present in the source project.
5. **Existing type warning:** If a type with the same ID already exists in the library (or an unmanaged local `form-definition.xml` exists), the preview warns and skips by default until the user explicitly chooses **Import with new type ID** or **Overwrite existing**.
6. **Save & validate:** Applying the import saves every created/renamed field and every imported type through the plugin's own `save` APIs, then runs model validation and updates where-used.

### Publish status ("Where published")

- Across the **Types** list, the **Publish** wizard's type & target pickers, and a dedicated per-type **Where published** table, every accessible project is shown with its live status for each type:
  - **Managed:** has a distribution record from this manager. Shows recorded version, fingerprint, and whether it is **Up to date**, **Outdated**, **Drifted (hand-edited)**, or **Missing**.
  - **Unmanaged:** a same-id `form-definition.xml` exists in the target that this manager did not write. Shows whether it **Matches generated** or **Differs from generated**.
  - **Doesn't have it:** absent in the target project.


## 9c. Per-type control overrides

- **Canonical library field:** Each library field keeps its canonical control (e.g. `file-name` uses the `file-name` control). Field data (id, primitive/suffix, label, help, required, constraints) lives on the library field.
- **Member-level override:** Each field placement inside a type can optionally store `control` and `controlProperties` on the type's member reference (`{ kind: "field", ref: "file-name", control: "auto-filename", controlProperties: {...} }`). Only controls compatible with the field's primitive and storage are offered (e.g. `input` ↔ `textarea` on `string`/`text`, `file-name` ↔ `auto-filename` on `file-name`).
- **Type builder & Diagram:** Overridden rows display `control: <override> (overridden)` with a **Reset** action and inline control-specific property inputs; diagram nodes show an `override` badge on the field row.
- **Generation:** Generates `<type>` and control-specific properties from the override while keeping id/suffix, label, help, required, and constraints from the library field.
- **Import:** When a source field differs from a library or shared field **only** in a compatible control (e.g. `auto-filename` vs `file-name`, or `input` vs `textarea`), it is treated as a **Match** with a per-type control override on the importing type rather than a conflict. Differences in primitive, required, or non-control properties remain conflicts.

## 10. APIs

Plugin REST scripts (`/studio/api/2/plugin/{siteId}/script/plugins/org/rd/plugin/contentmodel/content-model`):

| Method | Action | Purpose |
| --- | --- | --- |
| GET | `list` | Model, primitives, validation, generation state, diagram graph |
| GET | `primitives` | Primitive catalog |
| GET | `where-used` `kind`, `id` | Where-used incl. affected targets |
| GET | `validate` | Validate stored model |
| GET | `generate` `type` | Preview generated XML |
| GET | `sites` | Other projects of the user |
| GET | `closure` `types` | Dependency closure |
| GET | `distributions` | Distribution records with drift / out-of-date |
| GET | `graph` | Diagram nodes and edges |
| GET | `source-sites` | Accessible projects for import |
| GET | `source-types` `sourceSite` | Content types in a source project (read-only) |
| GET | `publish-status` | Per-type managed/unmanaged/absent status across all accessible projects |
| POST | `save` | Preview impact (`confirm=false`) or save and regenerate |
| POST | `validate` | Validate with one item replaced |
| POST | `generate` | Regenerate in the central project |
| POST | `delete` | Delete a model item in the central project only |
| POST | `plan` | Closure, drift flags and diffs |
| POST | `publish` | Push closure to targets and record distribution |
| POST | `import-plan` | Parse source types and classify fields as New / Match / Conflict + dependencies |
| POST | `import-apply` | Save resolved fields & types through plugin save APIs and validate |

Studio APIs used: content service (read/write/list/delete model items), configuration service (write form definitions), content type service (usage counts), sites and user services (project list and permissions), and for installation the marketplace copy API and `write_configuration` for `ui.xml`.

## 11. UI views

- **Fields:** table with search, create/edit dialog (primitive, control, computed XML ID, constraints, allowed types, item mode, options, repeat members), where-used dialog, delete.
- **Fragments:** list plus editor with ordered members (fields and fragments).
- **Types:** builder borrowing the Studio 5 layout — type list on the left, toolbar with Save / View XML / Regenerate, sections canvas in the middle, palette on the right with only existing fields and fragments plus **New field** (saves to the library first).
- **Diagram:** types as nodes, fragments as dashed nodes, solid arrows for node-selector/embedded references, dashed arrows for fragment usage. Clicking a type opens it in the builder; clicking a fragment opens the fragment editor.
- **Import:** three-step wizard (pick source project & types, preview New/Match/Conflict with side-by-side diffs, rename-on-conflict, and dependency discovery, save & validate).
- **Publish:** three-step wizard (pick, review closure and diff with drift flags, results) plus distribution records with "Review and push updates".
- Entry points: Project Tools page and a sidebar button that opens the app full screen.

### Diagram approach reused from the workflow plugin

From `plugin-studio-workflow` (`src/packages/crafterwf-board-components`):

- Library: **`@xyflow/react` 12** (React Flow), not dagre/elk.
- `ReactFlowProvider` wrapping the canvas; custom node component typed with `NodeProps`, drawn with plain `div`s and MUI `Typography`/`Chip` using theme colors, rounded border, colored top border and shadow (`WorkflowStepFlowNode.tsx`).
- `Handle` components for edge anchors; `Background` with dots; `onNodeClick` for selection (`WorkflowStepsFlowView.tsx`).
- Styling: `react-flow.css` copied from `@xyflow/react/dist/style.css` next to the bundle and loaded by a hook that adds a `<link>` plus a small critical style block (`useReactFlowStyles.ts`).
- Stylesheet URL: the workflow source names `/studio/static-assets/plugins/...`, but that URL returns 404 on this Studio 5 build. The browser actually loads the workflow stylesheet from `/studio/1/plugin/{siteId}/file/{pluginId}/apps/{name}/react-flow.css`, so Content Model Manager requests its `react-flow.css` from `/studio/1/plugin/{siteId}/file/org.rd.plugin.contentmodel/apps/contentmodel/react-flow.css`.
- Bundling: React Flow is bundled into `index.js`; the rollup `replace` plugin rewrites `import.meta.env` (used by zustand) because Studio's plugin loader rejects it.
- Difference: the workflow editor stores manual node positions. The content model diagram computes an automatic layered layout (longest-path layering, left to right) instead, so no layout library is added.

Studio 5 UI notes: layout uses `Box` with `display: flex` and explicit pixel gaps (MUI `Stack` ignores `gap`); MUI icons are wrapped in `<React.Suspense fallback={null}>`. The bundle also drops the bare `import 'react-dom'` left by React Flow's `createPortal` import.

## 12. Permissions

- Read (list, where-used, validate, preview, plan): members of the central project.
- Edit model, generate, delete model items, publish: system admins or admins of the central project.
- Writing into a target also requires admin rights in that target.

## 13. Phased plan

1. **v1 (this build):** model records, library, fragments, builder, diagram, generation, propagation in the central project, publish with closure, diff, drift and distribution records.
2. Later: per-target acceptance workflow; templates and controllers copied with types; geo point primitive; stored diagram positions.

## Runtime findings from the install into content-dictionary

- Studio's plugin script classloader does not include `groovy-json` or `groovy-xml`. The engine parses JSON with Jackson (`com.fasterxml.jackson.databind.ObjectMapper`, shipped with Studio) and XML with the JDK DOM parser. Offline compiles that put `bin/groovy/lib` on the classpath hide this, so classes are now compiled against Studio's own `WEB-INF/lib`.
- Studio's Groovy sandbox fails to compile nested classes (`SandboxTransformer.processConstructors` NullPointerException). The XML reader therefore uses plain helper functions over DOM elements instead of nested node classes.
- In Studio 5, `getCurrentUserSites()` is on `userService`, not `sitesService`. The project list for publishing uses `userService`.
- Studio stores new file names in lower case (`cmSmokeTitle` is saved as `cmsmoketitle.xml`). Updates, deletes and distribution records use the path the item was loaded from.
- Deleting a type removes only its model item. Its generated form definition stays in the central project, as the plugin never deletes generated files automatically.

### 9d. Import merge policy (best-fit canonical field)

When source definitions of the same field differ from each other or from the library, the import no longer skips them. It builds one best-fit canonical library field and records per-type overrides so each generated form stays functionally equivalent to the source form.

- Numeric limits and sizes (`maxlength`, `size`, `height`, `width`, `rows`, `cols`, `maxSize`, `maxOccurs`) take the largest value. Minimums take the smallest.
- `required` is false unless every using type requires the field. Types that require it get a per-type required override.
- Control and primitive: the canonical control is the one most types use. A compatible differing control becomes a per-type control override. When controls are truly incompatible (for example `rte` vs `input`, or `node-selector` vs `input`), the canonical control is the more capable one, and a per-type control override keeps the source control on the generated form. If the chosen control is not valid for the majority primitive, the primitive is changed to the one that control uses (for example `rte` uses `html`).
- `allowedTypes` is the union.
- Datasource references and similar settings (`datasource`, `itemManager`, `imageManager`, `rteConfiguration`) stay as per-type property overrides.
- Boolean properties such as `disableFlattening` and `forceRootBlockPTag` use the majority value; the other types get an override.
- Repeat-group members are the union of the source member lists. A type whose repeat differs keeps its own member list as an override.
- Labels, descriptions, help text, default values and variable names that differ are stored as per-type overrides.

The preview marks these fields **Merged** and shows what was chosen. **Import as new field** is still available when a separate field is wanted. Conflicts are no longer skipped.

**Case collisions.** Studio lowercases new file names, so ids that differ only in case (`ariaLabel` and `arialabel`) map to one canonical library field. The other spelling is stored as a per-type variable-name (`xmlId`) override, so each generated form keeps its original element name. The import never silently overwrites one spelling with the other.

**Duplicate ids in one section.** If one section defines the same logical field twice  (an example `/component/toolkit` has `topics_html` and `topics_o`, both of which strip to `topics`), the duplicate is collapsed into the canonical field and the preview notes the collapse. The generated toolkit form therefore keeps `topics_html` and does not keep the second `topics_o` repeat.

**Performance.** The model and the generated-form status are cached in memory and invalidated by a change stamp built from the `dateModified` and `state` Studio reports for model items and form definitions. Parsed source forms are cached by content. `action=list` is about 1.8 s once the script classes are warm, and `import-plan` for all 48 types of a sample project is about 11 s once warm. The first requests after a script reload are slower because the cache is empty and the classes are compiled again.

## Fragments deferred

Fragments are deferred (December 29, 2026). They do not map to a current concept in Studio's form engine, so the Fragments tab, the sidebar Fragments tree, fragment pickers, and fragment listing are turned off behind FRAGMENTS_ENABLED = false on the server and in the UI. The fragment code and the fragment content type are kept for later. Import never creates fragments.
