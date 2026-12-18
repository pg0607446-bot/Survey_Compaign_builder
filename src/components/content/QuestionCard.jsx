import { useStore } from '../../store';
import { Section, TextField, ToggleField } from '../ui/fields';
import OptionsEditor from './OptionsEditor';
import LogicEditor from './LogicEditor';

export default function QuestionCard({ index }) {
  const { setStep } = useStore();
  const base = `content.questions.${index}`;
  return (
    <Section title={`Question ${index + 1}`} defaultOpen={index === 0} onOpen={() => setStep(index)}>
      <div onFocusCapture={() => setStep(index)} className="stack">
        <TextField label="Title" path={`${base}.title`} placeholder="Question title" />
        <TextField label="Subtitle" path={`${base}.subtitle`} placeholder="Question description" multiline />
        <OptionsEditor qIndex={index} />
        <ToggleField label="Additional comments" path={`${base}.allowComments`} hint="Shows a comment box under the options." />
        <LogicEditor qIndex={index} />
        <TextField label="Submit button text" path={`${base}.submitText`} />
      </div>
    </Section>
  );
}
