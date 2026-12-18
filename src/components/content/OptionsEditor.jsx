import { useStore } from '../../store';
import { uid } from '../../data/defaults';

export default function OptionsEditor({ qIndex }) {
  const { state, updateQuestion } = useStore();
  const options = state.content.questions[qIndex].options;
  const canDelete = options.length > 2;

  const rename = (id, text) =>
    updateQuestion(qIndex, (q) => ({ ...q, options: q.options.map((o) => (o.id === id ? { ...o, text } : o)) }));
  const add = () =>
    updateQuestion(qIndex, (q) => ({ ...q, options: [...q.options, { id: uid(), text: `Option ${q.options.length + 1}` }] }));
  const remove = (id) =>
    updateQuestion(qIndex, (q) => ({
      ...q,
      options: q.options.filter((o) => o.id !== id),
      logic: q.logic.filter((r) => r.optionId !== id), // drop rules that pointed at the deleted option
    }));

  return (
    <div className="opts">
      <div className="field-label">Options <span className="muted">(minimum 2)</span></div>
      {options.map((o, i) => (
        <div className="opt-row" key={o.id}>
          <input type="text" value={o.text} aria-label={`Option ${i + 1}`} onChange={(e) => rename(o.id, e.target.value)} />
          <button type="button" className="icon-btn danger" disabled={!canDelete} aria-label={`Delete option ${i + 1}`}
            title={canDelete ? 'Delete option' : 'A question needs at least 2 options'} onClick={() => remove(o.id)}>✕</button>
        </div>
      ))}
      <button type="button" className="btn ghost" onClick={add}>+ Add option</button>
    </div>
  );
}
