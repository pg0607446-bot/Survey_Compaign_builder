import { useStore } from '../../store';
import { uid } from '../../data/defaults';

// Simplified (mock) conditional logic: "If answer is X, go to Y".
// The preview honours these rules when you press Submit.
export default function LogicEditor({ qIndex }) {
  const { state, updateQuestion } = useStore();
  const { questions, thankYou } = state.content;
  const q = questions[qIndex];

  const patch = (id, p) => updateQuestion(qIndex, (x) => ({ ...x, logic: x.logic.map((r) => (r.id === id ? { ...r, ...p } : r)) }));
  const add = () => updateQuestion(qIndex, (x) => ({ ...x, logic: [...x.logic, { id: uid(), optionId: x.options[0].id, target: 'next' }] }));
  const remove = (id) => updateQuestion(qIndex, (x) => ({ ...x, logic: x.logic.filter((r) => r.id !== id) }));

  return (
    <div className="logic">
      <div className="field-label">Logic</div>
      {q.logic.length === 0 && <p className="hint">No conditions yet. Answers go to the next page by default.</p>}
      {q.logic.map((r) => (
        <div className="logic-row" key={r.id}>
          <span>If answer is</span>
          <select value={r.optionId} aria-label="Selected option" onChange={(e) => patch(r.id, { optionId: e.target.value })}>
            {q.options.map((o, i) => <option key={o.id} value={o.id}>{o.text || `Option ${i + 1}`}</option>)}
          </select>
          <span>go to</span>
          <select value={r.target} aria-label="Redirect target" onChange={(e) => patch(r.id, { target: e.target.value })}>
            <option value="next">Next page</option>
            {questions.map((other, i) => i !== qIndex && <option key={other.id} value={other.id}>Question {i + 1}</option>)}
            <option value="thank">{thankYou.enabled ? 'Thank You page' : 'End survey'}</option>
          </select>
          <button type="button" className="icon-btn danger" aria-label="Delete condition" onClick={() => remove(r.id)}>✕</button>
        </div>
      ))}
      <button type="button" className="btn ghost" onClick={add}>+ Add condition</button>
    </div>
  );
}
