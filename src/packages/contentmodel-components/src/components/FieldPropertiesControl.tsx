/*
 * Content Model Manager - properties editor used by Studio's Content Model Field form.
 */
import * as React from 'react';
import PropertiesPanel, { PropertyMap } from './PropertiesPanel';

interface FormControlProps {
  value: any;
  setValue(value: any): void;
  field: { id: string };
  readonly: boolean;
  inputId: string;
}

function hostControls(): any {
  return (window as any).craftercms?.formsEngine?.controls ?? {};
}

function useFormValue(id: string): [any, (value: any) => void, boolean] {
  return hostControls().useFieldValue(id);
}

function parseMap(raw: any): { value: PropertyMap; valid: boolean } {
  if (raw === undefined || raw === null || raw === '') return { value: {}, valid: true };
  if (typeof raw === 'object' && !Array.isArray(raw)) return { value: raw, valid: true };
  try {
    const parsed = JSON.parse(String(raw));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return { value: parsed, valid: true };
  } catch {
    // Preserve invalid stored data until the user edits it.
  }
  return { value: {}, valid: false };
}

function text(v: any): string {
  if (v === undefined || v === null) return '';
  if (typeof v === 'object' && '#text' in v) return String(v['#text'] ?? '');
  return typeof v === 'object' ? JSON.stringify(v) : String(v);
}

function legacyProperties(legacy: any, base: PropertyMap): PropertyMap | null {
  if (!legacy || typeof legacy !== 'object') return null;
  const raw = Array.isArray(legacy) ? legacy : legacy.item;
  if (raw === undefined || raw === null || raw === '') return null;
  const items = Array.isArray(raw) ? raw : [raw];
  let out: PropertyMap = {};
  items.forEach((item: any) => {
    const k = text(item?.key_s);
    if (!k) return;
    const v = text(item?.value_s);
    const original = base[k];
    // Keep the typed value already stored in properties_s when the legacy copy is equivalent.
    const same =
      Object.prototype.hasOwnProperty.call(base, k) &&
      (original !== null && typeof original === 'object' ? JSON.stringify(original) : String(original ?? '')) === v;
    out = { ...out, [k]: same ? original : v };
  });
  return Object.keys(out).length ? out : null;
}

export function FieldPropertiesControl(props: FormControlProps) {
  const [control] = useFormValue('control_s');
  const [legacy, setLegacy] = useFormValue('controlProperties_o');
  const constraints = props.field.id === 'constraints_s';
  const parsed = parseMap(props.value);
  const previous = constraints ? null : legacyProperties(legacy, parsed.value);
  const value = previous ?? parsed.value;

  return (
    <PropertiesPanel
      control={text(control) || 'input'}
      kind={constraints ? 'constraints' : 'properties'}
      value={value}
      disabled={props.readonly}
      inputId={props.inputId}
      onChange={(next) => {
        props.setValue(JSON.stringify(next));
        if (!constraints && previous) setLegacy('');
      }}
    />
  );
}

/** Keeps previously stored key/value lists available to the unified properties editor without showing a second editor. */
export function LegacyPropertiesControl(_props: FormControlProps) {
  return null;
}
