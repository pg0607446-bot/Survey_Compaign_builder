// Converts the style objects stored in state into inline CSS for the preview.
export const boxCss = (m) => `${m.top}px ${m.right}px ${m.bottom}px ${m.left}px`;
export const radiusCss = (r) => `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px`;
export const fontCss = (s) => ({
  fontFamily: `'${s.fontFamily}', sans-serif`,
  fontSize: s.fontSize,
  fontWeight: s.bold ? 700 : s.fontWeight,
  fontStyle: s.italic ? 'italic' : 'normal',
  textDecoration: s.underline ? 'underline' : 'none',
});
export const textCss = (s) => ({
  ...fontCss(s),
  color: s.color,
  textAlign: s.align,
  margin: boxCss(s.margin),
  wordBreak: 'break-word',
});
const JUSTIFY = { left: 'flex-start', center: 'center', right: 'flex-end' };
export const btnWrapCss = (b) => ({
  display: 'flex',
  justifyContent: JUSTIFY[b.align],
  margin: boxCss(b.margin),
});
export const btnCss = (b) => ({
  ...fontCss(b),
  width: b.fullWidth ? '100%' : b.width,
  maxWidth: '100%',
  height: b.height,
  color: b.color,
  background: b.bg,
  border: `${b.borderWidth}px solid ${b.borderColor}`,
  borderRadius: radiusCss(b.radius),
  cursor: 'pointer',
});
export const optionAlign = (a) => JUSTIFY[a];
