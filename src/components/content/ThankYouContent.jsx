import { useRef, useState } from 'react';
import { useStore } from '../../store';
import { SelectField, TextField, ToggleField } from '../ui/fields';

const IMAGE_EXT = ['png', 'jpg', 'jpeg', 'gif'];
const MAX_BYTES = 5 * 1024 * 1024;

const readAs = (file, mode) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(new Error('Could not read the file.'));
    mode === 'text' ? r.readAsText(file) : r.readAsDataURL(file);
  });

export default function ThankYouContent() {
  const { state, set, setStep } = useStore();
  const ty = state.content.thankYou;
  const [error, setError] = useState('');
  const input = useRef(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    const ext = file.name.split('.').pop().toLowerCase();
    if (file.size > MAX_BYTES) return setError('File is larger than 5 MB. Choose a smaller one.');
    try {
      if (IMAGE_EXT.includes(ext)) {
        set('content.thankYou.media', { kind: 'image', src: await readAs(file, 'url'), name: file.name });
      } else if (ext === 'json') {
        const data = JSON.parse(await readAs(file, 'text'));
        if (!data.layers || !data.v) throw new Error('not lottie');
        set('content.thankYou.media', { kind: 'lottie', data, name: file.name });
      } else {
        return setError('Unsupported file. Use PNG, JPG, JPEG, GIF or a Lottie .json file.');
      }
      setStep('thank');
    } catch {
      setError('That file could not be used. Check that it is a valid image or Lottie JSON.');
    }
  };

  return (
    <div className="stack" onFocusCapture={() => ty.enabled && setStep('thank')}>
      <ToggleField label="Show Thank You page" path="content.thankYou.enabled" hint="Optional. Appears after the last question." />
      {ty.enabled && (
        <>
          <div className="field">
            <span className="field-label">Media</span>
            <div className="upload">
              <button type="button" className="btn" onClick={() => input.current.click()}>
                {ty.media ? 'Replace file' : 'Upload file'}
              </button>
              <input ref={input} type="file" hidden accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json" onChange={onFile} />
              {ty.media
                ? <span className="file">{ty.media.name}<button type="button" className="icon-btn danger" aria-label="Remove media" onClick={() => set('content.thankYou.media', null)}>✕</button></span>
                : <span className="hint">PNG, JPG, JPEG, GIF or Lottie (.json), up to 5 MB</span>}
            </div>
            {error && <p className="hint error" role="alert">{error}</p>}
          </div>
          <TextField label="Title" path="content.thankYou.title" />
          <TextField label="Subtitle" path="content.thankYou.subtitle" multiline />
          <TextField label="CTA button text" path="content.thankYou.ctaText" />
          <SelectField label="Redirect" path="content.thankYou.redirectType"
            options={[{ value: 'close', label: 'Close survey' }, { value: 'restart', label: 'Restart survey' }, { value: 'url', label: 'Open URL' }]} />
          {ty.redirectType === 'url' && <TextField label="URL" path="content.thankYou.redirectUrl" placeholder="https://example.com" />}
        </>
      )}
    </div>
  );
}
