import { fontCss, optionAlign } from '../../utils/css';

export default function OptionItem({ text, selected, layout, list, sel, unsel, onClick }) {
  const s = selected ? sel : unsel;
  const multi = layout === 'checkbox';
  const showBullet = layout !== 'filled';
  const bullet = showBullet && (
    <span className="bullet" style={{ borderRadius: multi ? 4 : '50%', order: layout === 'alternative' ? 2 : 0 }}>
      {selected && <i style={{ borderRadius: multi ? 2 : '50%' }} />}
    </span>
  );
  return (
    <button
      type="button"
      role={multi ? 'checkbox' : 'radio'}
      aria-checked={selected}
      onClick={onClick}
      className="p-option"
      style={{
        ...fontCss(s),
        minHeight: list.height,
        gap: list.bulletSpacing,
        borderRadius: list.radius,
        border: `${s.borderWidth}px solid ${s.borderColor}`,
        background: s.bg,
        color: s.color,
        justifyContent: layout === 'alternative' ? 'space-between' : optionAlign(s.align),
      }}
    >
      {bullet}
      <span style={{ textAlign: s.align, flex: layout === 'alternative' || s.align === 'left' || s.align === 'right' ? 1 : undefined, wordBreak: 'break-word' }}>{text}</span>
    </button>
  );
}
