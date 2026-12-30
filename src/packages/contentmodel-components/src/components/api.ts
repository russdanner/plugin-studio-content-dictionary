/*
 * Content Model Manager - API client and shared model types.
 */

import { get, postJSON } from '@craftercms/studio-ui/utils/ajax';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

/** Fragments are deferred: they do not map to a current concept in Studio's form engine. */
export const FRAGMENTS_ENABLED = false;

export type MemberKind = 'field' | 'fragment';
export interface Member {
  kind: MemberKind;
  ref: string;
  control?: string;
  controlProperties?: Record<string, string | number | boolean>;
  overrides?: Record<string, any>;
}

export interface FieldOption {
  key: string;
  value: string;
}

export interface FieldDef {
  id: string;
  xmlId?: string;
  label: string;
  description: string;
  help: string;
  primitive: string;
  control: string;
  defaultValue: string;
  required: boolean;
  constraints: Record<string, string | number | boolean>;
  properties: Record<string, string | number | boolean>;
  allowedTypes: string[];
  itemMode: string;
  repoPath: string;
  options: FieldOption[];
  members: Member[];
  version?: number;
  path?: string;
}

export interface FragmentDef {
  id: string;
  label: string;
  description: string;
  members: Member[];
  version?: number;
  path?: string;
}

export interface TypeSection {
  title: string;
  description: string;
  defaultOpen?: boolean;
  members: Member[];
}

export interface TypeDef {
  id: string;
  label: string;
  description: string;
  objectType: string;
  previewable: boolean;
  displayTemplate: string;
  quickCreate: boolean;
  quickCreatePath: string;
  mergeStrategy: string;
  sections: TypeSection[];
  version?: number;
  path?: string;
}

export interface DistributionFile {
  kind: string;
  typeId: string;
  path: string;
  fingerprint: string;
  modelVersion: number;
  pushedAt: string;
  pushedBy: string;
  drift?: boolean;
  outOfDate?: boolean;
  missing?: boolean;
  removedFromModel?: boolean;
}

export interface Distribution {
  targetSite: string;
  lastPush: string;
  files: DistributionFile[];
}

export interface Primitive {
  id: string;
  suffix: string;
  openSearch: string;
  label: string;
  controls: string[];
}

export interface Issue {
  level: 'error' | 'warning';
  code: string;
  message: string;
  kind?: string;
  id?: string;
  paths?: string[][];
  chain?: string[];
}

export interface GraphNode {
  id: string;
  kind: 'type' | 'fragment' | 'external';
  ref: string;
  label: string;
  objectType?: string;
  fieldCount?: number;
  memberCount?: number;
  hasErrors?: boolean;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  kind: 'reference' | 'fragment' | 'contains';
}

export interface GeneratedState {
  path: string;
  exists: boolean;
  upToDate: boolean;
  ok: boolean;
  managed: boolean;
}

export interface ModelList {
  success: boolean;
  siteId: string;
  canEdit: boolean;
  primitives: Primitive[];
  fields: FieldDef[];
  fragments: FragmentDef[];
  types: TypeDef[];
  distributions: Distribution[];
  validation: { ok: boolean; issues: Issue[]; types: Record<string, { ok: boolean; issues: Issue[] }> };
  generated: Record<string, GeneratedState>;
  graph: { nodes: GraphNode[]; edges: GraphEdge[] };
}

export interface TargetImpact {
  targetSite: string;
  types: string[];
}

export interface SaveResult {
  success: boolean;
  kind: string;
  id: string;
  isNew: boolean;
  saved: boolean;
  preview?: boolean;
  version?: number;
  error?: string;
  errors?: string[];
  newErrors?: Issue[];
  impact: { types: string[]; fragments: string[]; repeats: string[]; pathsByType: Record<string, string[][]>; targets: TargetImpact[] };
  regenerated?: { typeId: string; path: string; written: boolean; unchanged?: boolean; unmanaged?: boolean; message?: string }[];
}

export interface DiffLine {
  op: ' ' | '-' | '+';
  text: string;
}

export interface PlanFile {
  typeId: string;
  path: string;
  action: 'create' | 'update' | 'unchanged' | 'removed-from-model';
  drift: boolean;
  unmanaged: boolean;
  ok?: boolean;
  recordedVersion?: number;
  modelVersion?: number;
  contentCount?: number;
  message?: string;
  diff?: DiffLine[];
}

export interface PlanResult {
  success: boolean;
  selected: string[];
  blocked: boolean;
  error?: string;
  issues: Issue[];
  closure: { types: string[]; externalTypes: string[]; fragments: string[]; fields: string[]; datasources: { id: string; type: string; title: string }[] };
  targets: { targetSite: string; error?: string; files: PlanFile[] }[];
}

export interface PublishResult {
  success: boolean;
  results: { targetSite: string; error?: string; files: { typeId: string; path: string; result: string; contentCount?: number }[] }[];
}

export interface SiteInfo {
  siteId: string;
  name: string;
  canWrite: boolean;
}

const base = (siteId: string) =>
  `/studio/api/2/plugin/${encodeURIComponent(siteId)}/script/plugins/org/rd/plugin/contentmodel/content-model`;

function unwrap<T>(obs: Observable<any>): Observable<T> {
  return obs.pipe(
    map((r: any) => {
      const body = r && typeof r === 'object' && 'response' in r && ('xhr' in r || 'status' in r) ? r.response : r;
      if (body && typeof body === 'object' && body.result !== undefined) {
        return body.result as T;
      }
      return body as T;
    })
  );
}

export function apiGet<T>(siteId: string, params: Record<string, string>): Observable<T> {
  const q = new URLSearchParams(params).toString();
  return unwrap<T>(get(`${base(siteId)}?${q}`));
}

export function apiPost<T>(siteId: string, body: Record<string, unknown>): Observable<T> {
  return unwrap<T>(postJSON(base(siteId), body));
}

export function errorMessage(e: any): string {
  const body = e?.response;
  if (body && typeof body === 'object') {
    if (body.result?.error) return String(body.result.error);
    if (body.result?.message) return String(body.result.message);
    if (body.response?.message) return String(body.response.message);
    if (body.error) return String(body.error);
    if (body.message) return String(body.message);
  }
  return e?.message ? String(e.message) : 'Request failed';
}

export function errorBody(e: any): any {
  const body = e?.response;
  if (body && typeof body === 'object') {
    return body.result ?? body.response ?? body;
  }
  return null;
}

export const SUFFIXES: Record<string, string> = {
  string: '_s',
  text: '_t',
  html: '_html',
  int: '_i',
  long: '_l',
  float: '_f',
  double: '_d',
  boolean: '_b',
  date: '_dt',
  time: '_to',
  object: '_o'
};

export function xmlIdOf(f: Pick<FieldDef, 'id' | 'primitive' | 'control'>): string {
  if (f.control === 'file-name' || ['internal-name', 'file-name', 'disabled', 'placeInNav'].includes(f.id)) return f.id;
  return f.id + (SUFFIXES[f.primitive] ?? '');
}

export function emptyField(): FieldDef {
  return {
    id: '',
    label: '',
    description: '',
    help: '',
    primitive: 'string',
    control: 'input',
    defaultValue: '',
    required: false,
    constraints: {},
    properties: {},
    allowedTypes: [],
    itemMode: 'shared',
    repoPath: '',
    options: [],
    members: []
  };
}


export interface SourceSiteInfo extends SiteInfo {
  isSelf?: boolean;
}

export interface SourceTypeSummary {
  id: string;
  label: string;
  objectType: string;
  path: string;
}

export interface ImportFieldDiff {
  attr: string;
  existing: string;
  proposed: string;
}

export interface ImportFieldPlan {
  id: string;
  status: 'new' | 'match' | 'update' | 'conflict' | 'merged';
  proposed: FieldDef;
  existing: FieldDef | null;
  diffs: ImportFieldDiff[];
  conflictScope?: 'library' | 'between-types' | 'library-and-types' | null;
  usedByTypes?: string[];
  limitChanges?: { attr: string; from: string; to: string }[];
  sourceIds?: string[];
  chosen?: string[];
  overrides?: { typeId: string; fieldId: string; defaultControl: string; overrideControl: string }[];
}

export interface ImportTypePlan {
  id: string;
  type: TypeDef;
  status: 'new' | 'exists';
  existingLabel?: string | null;
  unmanagedLocalForm?: boolean;
  suggestedRenameId: string;
}

export interface ImportDependency {
  typeId: string;
  availableInSource: boolean;
}

export interface ImportPlanResult {
  success: boolean;
  sourceSite: string;
  fields: ImportFieldPlan[];
  types: ImportTypePlan[];
  dependencies: ImportDependency[];
  notes?: string[];
  controlOverrides?: { typeId: string; fieldId: string; defaultControl: string; overrideControl: string }[];
  summary: { newFields: number; matchingFields: number; updatedFields?: number; mergedFields?: number; conflicts: number; controlOverrides?: number; sharedAcrossTypes?: number };
  error?: string;
}

export interface ImportApplyResult {
  success: boolean;
  fieldsCreated: string[];
  fieldsReused: string[];
  fieldsRenamed: { from: string; to: string; label: string }[];
  fieldsSkipped: string[];
  typesSaved: { id: string; originalId: string; regenerated?: any[] }[];
  typesSkipped: string[];
  validation: { ok: boolean; issues: Issue[] };
  error?: string;
}

export interface ProjectTypeStatus {
  siteId: string;
  siteName: string;
  canWrite: boolean;
  kind: 'managed' | 'unmanaged' | 'source' | 'absent';
  state: 'up-to-date' | 'outdated' | 'drifted' | 'missing' | 'unmanaged-match' | 'unmanaged-diff' | 'source-match' | 'source-diff' | 'absent';
  recordedVersion?: number;
  modelVersion?: number;
  fingerprint?: string;
  pushedAt?: string;
  matchesGenerated?: boolean;
}

export interface TypePublishStatus {
  typeId: string;
  label: string;
  modelVersion: number;
  importedFrom?: string;
  projects: ProjectTypeStatus[];
}

export interface FieldUsageEntry {
  typeId: string;
  label: string;
  via: string[];
}

export interface FieldUsageResult {
  success: boolean;
  usage: Record<string, FieldUsageEntry[]>;
}

export interface FieldProjectEntry {
  siteId: string;
  siteName: string;
  kind: 'managed' | 'unmanaged' | 'source' | 'absent';
  state: string;
}

export interface FieldProjectsResult {
  success: boolean;
  projects: Record<string, FieldProjectEntry[]>;
}

export interface PublishStatusResult {
  success: boolean;
  sites: SiteInfo[];
  types: TypePublishStatus[];
}
