import { useStore } from '../../store';
import { Section } from '../ui/fields';
import IntroSection from './IntroSection';
import QuestionCard from './QuestionCard';
import ThankYouContent from './ThankYouContent';

export default function ContentPanel() {
  const { state } = useStore();
  return (
    <>
      <Section title="Introduction page" defaultOpen><IntroSection /></Section>
      <div className="subhead">Question pages</div>
      {state.content.questions.map((q, i) => <QuestionCard key={q.id} index={i} />)}
      <div className="subhead">Ending</div>
      <Section title="Thank You page"><ThankYouContent /></Section>
    </>
  );
}
