import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultState, makeQuestion } from './data/defaults';
import { setPath } from './utils/path';

const Ctx = createContext(null);
const KEY = 'survey-campaign-builder-v1';

const load = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore corrupted / unavailable storage */ }
  return defaultState();
};

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [step, setStep] = useState(0); // preview step: question index or 'thank'

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full */ }
  }, [state]);

  const set = useCallback((path, value) => setState((s) => setPath(s, path, value)), []);
  const update = useCallback((fn) => setState(fn), []);

  const updateQuestion = useCallback((index, fn) =>
    setState((s) => ({
      ...s,
      content: { ...s.content, questions: s.content.questions.map((q, i) => (i === index ? fn(q) : q)) },
    })), []);

  // Growing adds new Question sections, shrinking removes from the end. Existing ones are kept.
  const setCount = useCallback((n) =>
    setState((s) => {
      const qs = s.content.questions;
      const next = n > qs.length
        ? [...qs, ...Array.from({ length: n - qs.length }, (_, i) => makeQuestion(qs.length + i + 1))]
        : qs.slice(0, n);
      return { ...s, content: { ...s.content, pageCount: n, questions: next } };
    }), []);

  const reset = useCallback(() => { setState(defaultState()); setStep(0); }, []);

  const value = useMemo(
    () => ({ state, set, update, updateQuestion, setCount, reset, step, setStep }),
    [state, step, set, update, updateQuestion, setCount, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
