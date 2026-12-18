import { useEffect, useState } from 'react';
import { useStore } from '../../store';

const MAX = 20;

export default function IntroSection() {
  const { state, setCount } = useStore();
  const count = state.content.pageCount;
  const [text, setText] = useState(String(count));
  useEffect(() => setText(String(count)), [count]);

  const change = (raw) => {
    setText(raw); // let the person clear the field while typing
    const n = parseInt(raw, 10);
    if (Number.isInteger(n) && n >= 1 && n <= MAX) setCount(n);
  };
  const invalid = text !== '' && !(Number(text) >= 1 && Number(text) <= MAX);

  return (
    <div>
      <label className="field">
        <span className="field-label">Number of survey pages</span>
        <span className="stepper">
          <button type="button" aria-label="Remove a page" disabled={count <= 1} onClick={() => setCount(count - 1)}>−</button>
          <input type="number" min={1} max={MAX} value={text} onChange={(e) => change(e.target.value)}
            onBlur={() => setText(String(count))} />
          <button type="button" aria-label="Add a page" disabled={count >= MAX} onClick={() => setCount(count + 1)}>+</button>
        </span>
      </label>
      <p className={`hint ${invalid ? 'error' : ''}`}>
        {invalid ? `Enter a whole number from 1 to ${MAX}.` : 'Each page is one question. Changing this adds or removes Question sections below.'}
      </p>
    </div>
  );
}
