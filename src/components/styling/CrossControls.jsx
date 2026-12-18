import { useRef, useState } from 'react';
import { useStore } from '../../store';
import { BoxFields, ColorField, NumberField, ToggleField } from '../ui/fields';
import CrossIcon from '../preview/CrossIcon';

const STYLES = [
  { id: 'classic', label: 'Classic' },
  { id: 'thin', label: 'Thin' },
  { id: 'bold', label: 'Bold' },
  { id: 'circle', label: 'Circle' },
  { id: 'square', label: 'Square' },
];

export default function CrossControls() {
  const { state, set } = useStore();
  const c = state.style.cross;
  const input = useRef(null);
  const [error, setError] = useState('');

  const onFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(png|jpe?g|gif|svg\+xml|webp)$/.test(file.type)) return setError('Use a PNG, JPG, GIF, WebP or SVG image.');
    if (file.size > 1024 * 1024) return setError('Icon is larger than 1 MB. Choose a smaller one.');
    setError('');
    const r = new FileReader();
    r.onload = () => set('style.cross.customIcon', { src: r.result, name: file.name });
    r.readAsDataURL(file);
  };

  return (
    <>
      <ToggleField label="Show cross button" path="style.cross.enabled" />
      {c.enabled && (
        <>
          <div className="field">
            <span className="field-label">Style</span>
            <div className="cross-grid">
              {STYLES.map((s) => (
                <button key={s.id} type="button" aria-pressed={c.style === s.id && !c.customIcon}
                  className={c.style === s.id && !c.customIcon ? 'active' : ''}
                  onClick={() => { set('style.cross.style', s.id); set('style.cross.customIcon', null); }}>
                  <CrossIcon variant={s.id} size={26} color="#1c2024" fill="#eceef2" stroke="#c4c9d2" />
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Custom icon</span>
            <div className="upload">
              <button type="button" className="btn" onClick={() => input.current.click()}>{c.customIcon ? 'Replace icon' : 'Upload icon'}</button>
              <input ref={input} type="file" hidden accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml" onChange={onFile} />
              {c.customIcon && <span className="file">{c.customIcon.name}<button type="button" className="icon-btn danger" aria-label="Remove custom icon" onClick={() => set('style.cross.customIcon', null)}>✕</button></span>}
            </div>
            {error && <p className="hint error" role="alert">{error}</p>}
          </div>
          <div className="grid3">
            <ColorField label="Cross" path="style.cross.color" />
            <ColorField label="Fill" path="style.cross.fill" />
            <ColorField label="Stroke" path="style.cross.stroke" />
          </div>
          <NumberField label="Size" path="style.cross.size" min={12} max={64} />
          <BoxFields path="style.cross.margin" />
        </>
      )}
    </>
  );
}
