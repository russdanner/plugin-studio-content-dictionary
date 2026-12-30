/*
 * Content Model Manager - Studio-style editor for control properties and constraints.
 */
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { getPropertyDescriptors, PropertyDescriptor } from './propertyDescriptors';

export type PropertyMap = Record<string, any>;

const has = (o: PropertyMap, k: string) => Object.prototype.hasOwnProperty.call(o, k);

function put(o: PropertyMap, k: string, v: any): PropertyMap {
  const next = { ...o };
  Object.defineProperty(next, k, { value: v, enumerable: true, writable: true, configurable: true });
  return next;
}

function without(o: PropertyMap, k: string): PropertyMap {
  const next = { ...o };
  delete next[k];
  return next;
}

function jsonValue(v: any): any {
  if (typeof v !== 'string') return v;
  const s = v.trim();
  if (s.startsWith('{') || s.startsWith('[')) {
    try {
      return JSON.parse(s);
    } catch {
      return v;
    }
  }
  return v;
}

function truthy(v: any): boolean {
  return v === true || String(v).toLowerCase() === 'true';
}

function PropertyInput(props: {
  descriptor: PropertyDescriptor;
  value: any;
  disabled?: boolean;
  id?: string;
  onChange(value: any): void;
}) {
  const { descriptor: d, disabled, id, onChange } = props;
  const value = props.value === undefined || props.value === null ? d.defaultValue : props.value;

  if (d.type === 'boolean') {
    return (
      <FormControlLabel
        sx={{ m: 0, justifyContent: 'space-between', width: '100%' }}
        labelPlacement="start"
        control={<Switch id={id} size="small" checked={truthy(value ?? false)} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />}
        label={<Typography variant="body2">{d.label}</Typography>}
      />
    );
  }

  if (d.type === 'range') {
    const parsed = jsonValue(value);
    const isObject = parsed && typeof parsed === 'object' && !Array.isArray(parsed);
    const range: PropertyMap = isObject
      ? parsed
      : { exact: parsed === undefined || parsed === null ? '' : String(parsed), min: '', max: '' };
    const update = (k: string, v: string) => {
      const next: PropertyMap = { ...range, [k]: v };
      if (k === 'exact' && v !== '') {
        next.min = '';
        next.max = '';
      } else if (k !== 'exact' && v !== '') {
        next.exact = '';
      }
      onChange(typeof value === 'object' && value !== null ? next : JSON.stringify(next));
    };
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <Typography variant="body2">{d.label}</Typography>
        <Box sx={{ display: 'flex', gap: '8px' }}>
          {(['exact', 'min', 'max'] as const).map((k, i) => (
            <TextField
              key={k}
              id={i === 0 ? id : undefined}
              size="small"
              type="number"
              label={k === 'exact' ? 'Exact' : k === 'min' ? 'Min' : 'Max'}
              value={range[k] ?? ''}
              disabled={disabled}
              onChange={(e) => update(k, e.target.value)}
              sx={{ flex: 1 }}
            />
          ))}
        </Box>
      </Box>
    );
  }

  if (d.type === 'select') {
    const parsed = jsonValue(value);
    const structured = Array.isArray(parsed);
    const selected = structured
      ? String((parsed.find((o: any) => o && o.selected) ?? {}).value ?? '')
      : String(parsed ?? '');
    const choices = d.choices ?? [];
    return (
      <TextField
        id={id}
        select
        size="small"
        fullWidth
        label={d.label}
        value={selected}
        disabled={disabled}
        helperText={d.description}
        onChange={(e) => {
          const next = e.target.value;
          if (structured) {
            const updated = parsed.map((o: any) => ({ ...o, selected: String(o.value) === next }));
            onChange(typeof value === 'string' ? JSON.stringify(updated) : updated);
          } else {
            onChange(next);
          }
        }}
      >
        {choices.some((c) => c.value === selected) ? null : (
          <MenuItem value={selected}>{selected || '—'}</MenuItem>
        )}
        {choices.map((c) => (
          <MenuItem key={c.value} value={c.value}>
            {c.label}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  const multiline = d.type === 'multiline';
  return (
    <TextField
      id={id}
      size="small"
      fullWidth
      type={d.type === 'int' ? 'number' : 'text'}
      multiline={multiline}
      minRows={multiline ? 2 : undefined}
      label={d.label}
      value={value ?? ''}
      disabled={disabled}
      helperText={d.description || (d.type === 'datasource' ? 'Data source ID' : undefined)}
      onChange={(e) => {
        const v = e.target.value;
        if (d.type === 'int' && v !== '' && !Number.isNaN(Number(v))) onChange(Number(v));
        else onChange(v);
      }}
    />
  );
}

function NestedValue(props: { value: any; disabled?: boolean; onChange(value: any): void }) {
  const { value, disabled, onChange } = props;
  const array = Array.isArray(value);
  const entries: [string, any][] = array ? value.map((v: any, i: number) => [String(i), v]) : Object.entries(value);
  const change = (k: string, v: any, remove = false) => {
    if (array) {
      const next = value.slice();
      if (remove) next.splice(Number(k), 1);
      else next[Number(k)] = v;
      onChange(next);
    } else {
      onChange(remove ? without(value, k) : put(value, k, v));
    }
  };
  const [newKey, setNewKey] = React.useState('');
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px', pl: '12px', borderLeft: 1, borderColor: 'divider', width: '100%' }}>
      {entries.map(([k, v]) => (
        <Box key={k} sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {array || disabled ? (
            <Typography variant="body2" color="text.secondary" sx={{ minWidth: '24px' }}>
              {array ? Number(k) + 1 : k}
            </Typography>
          ) : (
            <NameInput
              name={k}
              exists={(n) => has(value, n)}
              onRename={(n) => {
                const next: PropertyMap = {};
                Object.entries(value).forEach(([old, item]) => {
                  Object.defineProperty(next, old === k ? n : old, {
                    value: item,
                    enumerable: true,
                    writable: true,
                    configurable: true
                  });
                });
                onChange(next);
              }}
            />
          )}
          <GenericInput label={array ? 'Value' : k} value={v} disabled={disabled} onChange={(next) => change(k, next)} />
          {!disabled && (
            <DeleteButton onClick={() => change(k, undefined, true)} />
          )}
        </Box>
      ))}
      {!disabled && (
        <Box sx={{ display: 'flex', gap: '8px' }}>
          {!array && (
            <TextField size="small" label="Name" value={newKey} onChange={(e) => setNewKey(e.target.value)} />
          )}
          <Button
            size="small"
            disabled={!array && (!newKey.trim() || has(value, newKey.trim()))}
            onClick={() => {
              if (array) onChange([...value, '']);
              else onChange(put(value, newKey.trim(), ''));
              setNewKey('');
            }}
          >
            Add
          </Button>
        </Box>
      )}
    </Box>
  );
}

function DeleteButton(props: { onClick(): void }) {
  return (
    <Tooltip title="Remove">
      <IconButton size="small" aria-label="Remove property" onClick={props.onClick}>
        <DeleteOutlineRoundedIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}

function GenericInput(props: { label: string; value: any; disabled?: boolean; onChange(value: any): void }) {
  const { label, value, disabled, onChange } = props;
  if (value !== null && typeof value === 'object') {
    return <NestedValue value={value} disabled={disabled} onChange={onChange} />;
  }
  if (typeof value === 'boolean') {
    return (
      <FormControlLabel
        sx={{ m: 0, flex: 1 }}
        control={<Switch size="small" checked={value} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />}
        label={value ? 'Yes' : 'No'}
      />
    );
  }
  return (
    <TextField
      size="small"
      fullWidth
      label={label}
      value={value ?? ''}
      disabled={disabled}
      onChange={(e) => {
        const v = e.target.value;
        onChange(typeof value === 'number' && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v);
      }}
    />
  );
}

function NameInput(props: { name: string; exists(name: string): boolean; onRename(name: string): void }) {
  const [name, setName] = React.useState(props.name);
  React.useEffect(() => setName(props.name), [props.name]);
  const commit = () => {
    const n = name.trim();
    if (!n || n === props.name) {
      setName(props.name);
      return;
    }
    if (props.exists(n)) {
      setName(props.name);
      return;
    }
    props.onRename(n);
  };
  return (
    <TextField
      size="small"
      label="Property name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commit();
        }
      }}
      sx={{ flex: 1, minWidth: 0 }}
    />
  );
}

export default function PropertiesPanel(props: {
  control: string;
  kind?: 'properties' | 'constraints';
  value?: PropertyMap | null;
  disabled?: boolean;
  inputId?: string;
  overridden?: string[];
  onChange(value: PropertyMap, changedKey: string, changedValue: any): void;
  onReset?(key: string): void;
  onRemove?(key: string): void;
}) {
  const { control, kind = 'properties', disabled, overridden = [] } = props;
  const value: PropertyMap = props.value ?? {};
  const descriptors = getPropertyDescriptors(control)[kind];
  const known = new Set(descriptors.map((d) => d.key));
  const unknown = Object.keys(value).filter((k) => !known.has(k) && !(kind === 'constraints' && k === 'required'));
  const [adding, setAdding] = React.useState(false);
  const [newName, setNewName] = React.useState('');
  const [newValue, setNewValue] = React.useState('');

  const change = (k: string, v: any) => props.onChange(put(value, k, v), k, v);
  const remove = (k: string) => {
    if (props.onRemove) props.onRemove(k);
    else props.onChange(without(value, k), k, undefined);
  };
  const rename = (k: string, n: string) => {
    const next: PropertyMap = {};
    Object.entries(value).forEach(([old, v]) => {
      Object.defineProperty(next, old === k ? n : old, { value: v, enumerable: true, writable: true, configurable: true });
    });
    if (props.onRemove) {
      // Overrides represent removal explicitly; the parent handles renaming through the combined update.
    }
    props.onChange(next, n, value[k]);
  };

  const candidate = newName.trim();
  const addError = candidate && (known.has(candidate) || has(value, candidate)) ? 'This property already exists' : '';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      {descriptors.map((d, i) => {
        const current = value[d.key];
        const parsed = jsonValue(current);
        const structuredLegacy =
          current !== null &&
          typeof current === 'object' &&
          d.type !== 'range' &&
          d.type !== 'select';
        const invalidStructured =
          (d.type === 'range' && typeof current === 'string' && current.trim().startsWith('[') && Array.isArray(parsed));
        return (
          <Box key={d.key}>
            {structuredLegacy || invalidStructured ? (
              <Box>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {d.label}
                </Typography>
                <NestedValue value={parsed} disabled={disabled} onChange={(v) => change(d.key, v)} />
              </Box>
            ) : (
              <PropertyInput
                descriptor={d}
                value={current}
                disabled={disabled}
                id={i === 0 ? props.inputId : undefined}
                onChange={(v) => change(d.key, v)}
              />
            )}
            {props.onReset && overridden.indexOf(d.key) >= 0 && (
              <Typography variant="caption" color="text.secondary">
                Overridden for this type
                {!disabled && (
                  <>
                    {' · '}
                    <Link component="button" type="button" variant="caption" onClick={() => props.onReset!(d.key)}>
                      Use library default
                    </Link>
                  </>
                )}
              </Typography>
            )}
          </Box>
        );
      })}

      {descriptors.length === 0 && unknown.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          {kind === 'constraints' ? 'No additional constraints for this control.' : 'No additional properties for this control.'}
        </Typography>
      )}

      {unknown.length > 0 && (
        <>
          <Typography variant="subtitle2" color="text.secondary">
            {kind === 'constraints' ? 'Other constraints' : 'Other properties'}
          </Typography>
          {unknown.map((k) => (
            <Box key={k} sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {disabled ? (
                <Typography variant="body2" sx={{ flex: 1 }}>
                  {k}
                </Typography>
              ) : (
                <NameInput name={k} exists={(n) => known.has(n) || has(value, n)} onRename={(n) => rename(k, n)} />
              )}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <GenericInput label="Value" value={value[k]} disabled={disabled} onChange={(v) => change(k, v)} />
              </Box>
              {!disabled && <DeleteButton onClick={() => remove(k)} />}
            </Box>
          ))}
        </>
      )}

      {!disabled &&
        (adding ? (
          <Box sx={{ display: 'flex', gap: '8px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <TextField
              size="small"
              autoFocus
              label="Property name"
              value={newName}
              error={!!addError}
              helperText={addError || undefined}
              onChange={(e) => setNewName(e.target.value)}
              sx={{ flex: 1, minWidth: '100px' }}
            />
            <TextField
              size="small"
              label="Value"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              sx={{ flex: 1, minWidth: '100px' }}
            />
            <Button
              size="small"
              disabled={!candidate || !!addError}
              onClick={() => {
                change(candidate, newValue);
                setNewName('');
                setNewValue('');
                setAdding(false);
              }}
            >
              Add
            </Button>
            <Button
              size="small"
              onClick={() => {
                setAdding(false);
                setNewName('');
                setNewValue('');
              }}
            >
              Cancel
            </Button>
          </Box>
        ) : (
          <Box>
            <Button size="small" onClick={() => setAdding(true)}>
              {kind === 'constraints' ? 'Add constraint' : 'Add property'}
            </Button>
          </Box>
        ))}
    </Box>
  );
}
