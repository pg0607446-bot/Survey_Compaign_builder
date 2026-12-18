import { FONTS, WEIGHTS } from '../../data/defaults';
import { useStore } from '../../store';
import { getPath } from '../../utils/path';
import {
  BoxFields, ColorField, CornerFields, NumberField, SegmentedField, SelectField, StyleToggles, ToggleField,
} from './fields';

const ALIGN = [{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }, { value: 'right', label: 'Right' }];

// Reusable: title, subtitle, thank-you title/subtitle all share this one editor.
export function TextStyleControls({ path, weight = true }) {
  return (
    <>
      <ColorField label="Color" path={`${path}.color`} />
      <div className="grid2">
        <SelectField label="Font family" path={`${path}.fontFamily`} options={FONTS} />
        <NumberField label="Font size" path={`${path}.fontSize`} min={8} max={72} />
      </div>
      {weight && <SelectField label="Font weight" path={`${path}.fontWeight`} options={WEIGHTS} />}
      <StyleToggles path={path} />
      <SegmentedField label="Alignment" path={`${path}.align`} options={ALIGN} />
      <BoxFields path={`${path}.margin`} />
    </>
  );
}

// Reusable: selected option, unselected option, additional comment box.
export function BoxStateControls({ path }) {
  return (
    <>
      <div className="grid3">
        <ColorField label="Border" path={`${path}.borderColor`} />
        <ColorField label="Text" path={`${path}.color`} />
        <ColorField label="Background" path={`${path}.bg`} />
      </div>
      <NumberField label="Border width" path={`${path}.borderWidth`} max={12} />
      <div className="grid2">
        <SelectField label="Font" path={`${path}.fontFamily`} options={FONTS} />
        <NumberField label="Font size" path={`${path}.fontSize`} min={8} max={48} />
      </div>
      <SelectField label="Font weight" path={`${path}.fontWeight`} options={WEIGHTS} />
      <StyleToggles path={path} />
      <SegmentedField label="Alignment" path={`${path}.align`} options={ALIGN} />
    </>
  );
}

// Reusable: the Submit/CTA button and the Thank You button.
export function ButtonControls({ path }) {
  const { state } = useStore();
  const full = getPath(state, `${path}.fullWidth`);
  return (
    <>
      <ToggleField label="Occupy full width" path={`${path}.fullWidth`} />
      <div className="grid3">
        <ColorField label="Border" path={`${path}.borderColor`} />
        <ColorField label="Text" path={`${path}.color`} />
        <ColorField label="Background" path={`${path}.bg`} />
      </div>
      <div className="grid2">
        <SelectField label="Font" path={`${path}.fontFamily`} options={FONTS} />
        <NumberField label="Font size" path={`${path}.fontSize`} min={8} max={40} />
      </div>
      <StyleToggles path={path} />
      <div className="grid3">
        <NumberField label="Height" path={`${path}.height`} min={20} max={120} />
        <NumberField label="Width" path={`${path}.width`} min={40} max={400} disabled={full} />
        <NumberField label="Border width" path={`${path}.borderWidth`} max={12} />
      </div>
      <CornerFields path={`${path}.radius`} />
      <SegmentedField label="Alignment" path={`${path}.align`} options={ALIGN} disabled={full} />
      <BoxFields path={`${path}.margin`} />
    </>
  );
}
