import { useEffect, useState } from 'react';
import { useStore } from '../../store';
import { getPath } from '../../utils/path';

// Every field is bound to a dotted path in the store, so one tiny component
// covers every control in the Content and Styling tabs.

export function Section({ title, children, defaultOpen = false, onOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={`section ${open ? 'open' : ''}`}>
      <button type="button" className="section-head" aria-expanded={open}
        onClick={() => { setOpen(!open); if (!open && onOpen) onOpen(); }}>
        <span>{title}</span>
        <span className="chev" aria-hidden>▾</span>
      </button>
      {open && <div className="section-body">{children}</div>}
    </section>
  );
}

export const Group = ({ title, children }) => (
  <fieldset className="group">
    {title && <legend>{title}</legend>}
    {children}
  </fieldset>
);

export const Field = ({ label, children }) => (
  <label className="field">
    <span className="field-label">{label}</span>
    {children}
  </label>
);

export function TextField({ label, path, placeholder, multiline }) {
  const { state, set } = useStore();
  const value = getPath(state, path) ?? '';
  const props = { value, placeholder, onChange: (e) => set(path, e.target.value) };
  return <Field label={label}>{multiline ? <textarea rows={2} {...props} /> : <input type="text" {...props} />}</Field>;
}

export function NumberField({ label, path, min = 0, max = 999, step = 1, unit = 'px', disabled }) {
  const { state, set } = useStore();
  const value = getPath(state, path);
  return (
    <Field label={label}>
      <span className="num">
        <input type="number" value={value} min={min} max={max} step={step} disabled={disabled}
          onChange={(e) => {
            const n = e.target.value === '' ? 0 : Number(e.target.value);
            set(path, Math.min(max, Math.max(min, n)));
          }} />
        {unit && <em>{unit}</em>}
      </span>
    </Field>
  );
}

export function RangeField({ label, path, min = 0, max = 100, unit = '%' }) {
  const { state, set } = useStore();
  const value = getPath(state, path);
  return (
    <Field label={label}>
      <span className="range">
        <input type="range" min={min} max={max} value={value} onChange={(e) => set(path, Number(e.target.value))} />
        <output>{value}{unit}</output>
      </span>
    </Field>
  );
}

export function SelectField({ label, path, options }) {
  const { state, set } = useStore();
  const value = getPath(state, path);
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => {
        const raw = e.target.value;
        set(path, typeof options[0] === 'number' ? Number(raw) : raw);
      }}>
        {options.map((o) => {
          const v = typeof o === 'object' ? o.value : o;
          const l = typeof o === 'object' ? o.label : o;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </Field>
  );
}

export function ToggleField({ label, path, hint }) {
  const { state, set } = useStore();
  const on = !!getPath(state, path);
  return (
    <div className="toggle-row">
      <div>
        <div className="field-label">{label}</div>
        {hint && <div className="hint">{hint}</div>}
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={label}
        className={`switch ${on ? 'on' : ''}`} onClick={() => set(path, !on)}><i /></button>
    </div>
  );
}

const HEX = /^#[0-9a-f]{6}$/i;
export function ColorField({ label, path }) {
  const { state, set } = useStore();
  const value = getPath(state, path);
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <Field label={label}>
      <span className="color">
        <input type="color" value={HEX.test(value) ? value : '#000000'} onChange={(e) => set(path, e.target.value)} />
        <input type="text" value={text} maxLength={7} spellCheck={false}
          onChange={(e) => { setText(e.target.value); if (HEX.test(e.target.value)) set(path, e.target.value); }} />
      </span>
    </Field>
  );
}

export function SegmentedField({ label, path, options, disabled }) {
  const { state, set } = useStore();
  const value = getPath(state, path);
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className={`seg ${disabled ? 'disabled' : ''}`} role="group" aria-label={label}>
        {options.map((o) => {
          const v = typeof o === 'object' ? o.value : o;
          const l = typeof o === 'object' ? o.label : o;
          return (
            <button key={v} type="button" disabled={disabled} className={value === v ? 'active' : ''}
              aria-pressed={value === v} onClick={() => set(path, v)}>{l}</button>
          );
        })}
      </div>
    </div>
  );
}

// Bold / Italic / Underline: three independent booleans stored beside each other.
export function StyleToggles({ path, label = 'Font style' }) {
  const { state, set } = useStore();
  const items = [
    ['bold', 'B', { fontWeight: 800 }], ['italic', 'I', { fontStyle: 'italic' }], ['underline', 'U', { textDecoration: 'underline' }],
  ];
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="seg" role="group" aria-label={label}>
        {items.map(([key, text, css]) => {
          const on = !!getPath(state, `${path}.${key}`);
          return (
            <button key={key} type="button" aria-pressed={on} aria-label={key} style={css}
              className={on ? 'active' : ''} onClick={() => set(`${path}.${key}`, !on)}>{text}</button>
          );
        })}
      </div>
    </div>
  );
}

export function BoxFields({ label = 'Margins', path }) {
  return (
    <Group title={label}>
      <div className="grid4">
        <NumberField label="Top" path={`${path}.top`} min={-100} unit="" />
        <NumberField label="Bottom" path={`${path}.bottom`} min={-100} unit="" />
        <NumberField label="Left" path={`${path}.left`} min={-100} unit="" />
        <NumberField label="Right" path={`${path}.right`} min={-100} unit="" />
      </div>
    </Group>
  );
}

export function CornerFields({ label = 'Corner radius', path }) {
  return (
    <Group title={label}>
      <div className="grid4">
        <NumberField label="Top left" path={`${path}.tl`} unit="" />
        <NumberField label="Top right" path={`${path}.tr`} unit="" />
        <NumberField label="Bottom left" path={`${path}.bl`} unit="" />
        <NumberField label="Bottom right" path={`${path}.br`} unit="" />
      </div>
    </Group>
  );
}
