import { Section, Group, ColorField, CornerFields, NumberField, RangeField, SegmentedField, BoxFields } from '../ui/fields';
import { BoxStateControls, ButtonControls, TextStyleControls } from '../ui/controls';
import { useStore } from '../../store';
import CrossControls from './CrossControls';

const LAYOUTS = [
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'filled', label: 'Filled' },
  { value: 'alternative', label: 'Alternative' },
];

export default function StylingPanel() {
  const { state, setStep } = useStore();
  const tyOn = state.content.thankYou.enabled;
  return (
    <>
      <Section title="Appearance" defaultOpen>
        <ColorField label="Background color" path="style.appearance.bg" />
        <CornerFields path="style.appearance.radius" />
        <Group title="Display">
          <NumberField label="Delay" path="style.appearance.delay" max={60} unit="seconds" />
          <p className="hint">The preview applies the delay when you press Replay.</p>
        </Group>
        <Group title="Backdrop">
          <ColorField label="Backdrop color" path="style.appearance.backdropColor" />
          <RangeField label="Backdrop opacity" path="style.appearance.backdropOpacity" />
        </Group>
      </Section>

      <div className="subhead">Question page</div>
      <Section title="Question title"><TextStyleControls path="style.title" /></Section>
      <Section title="Subtitle"><TextStyleControls path="style.subtitle" /></Section>
      <Section title="Option list">
        <SegmentedField label="Option layout" path="style.optionList.layout" options={LAYOUTS} />
        <p className="hint">Checkbox allows picking several options. The others pick one.</p>
        <div className="grid2">
          <NumberField label="Option height" path="style.optionList.height" min={24} max={120} />
          <NumberField label="Corner radius" path="style.optionList.radius" max={60} />
          <NumberField label="Bullet spacing" path="style.optionList.bulletSpacing" max={40} />
          <NumberField label="Option spacing" path="style.optionList.optionSpacing" max={40} />
        </div>
      </Section>
      <Section title="Selected option"><BoxStateControls path="style.selected" /></Section>
      <Section title="Unselected option"><BoxStateControls path="style.unselected" /></Section>
      <Section title="Additional comment"><BoxStateControls path="style.comment" /></Section>
      <Section title="CTA button"><ButtonControls path="style.cta" /></Section>
      <Section title="Cross button"><CrossControls /></Section>

      <div className="subhead">Thank You page{!tyOn && ' (turned off in Content)'}</div>
      <Section title="Title" onOpen={() => tyOn && setStep('thank')}><TextStyleControls path="style.thankYou.title" weight={false} /></Section>
      <Section title="Subtitle" onOpen={() => tyOn && setStep('thank')}><TextStyleControls path="style.thankYou.subtitle" weight={false} /></Section>
      <Section title="Image" onOpen={() => tyOn && setStep('thank')}>
        <div className="grid2">
          <NumberField label="Width" path="style.thankYou.image.width" min={20} max={320} />
          <NumberField label="Height" path="style.thankYou.image.height" min={20} max={320} />
        </div>
        <BoxFields path="style.thankYou.image.margin" />
      </Section>
      <Section title="Thank You button" onOpen={() => tyOn && setStep('thank')}><ButtonControls path="style.thankYou.button" /></Section>
    </>
  );
}
