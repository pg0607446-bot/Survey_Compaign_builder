export default function CrossIcon({ variant = 'classic', size = 24, color, fill, stroke }) {
  const width = variant === 'thin' ? 1.4 : variant === 'bold' ? 3.4 : 2;
  const shape =
    variant === 'circle' ? <circle cx="12" cy="12" r="11" fill={fill} stroke={stroke} strokeWidth="1.2" />
    : variant === 'square' ? <rect x="1" y="1" width="22" height="22" rx="6" fill={fill} stroke={stroke} strokeWidth="1.2" />
    : null;
  const a = shape ? 7.5 : 5;
  const b = 24 - a;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {shape}
      <path d={`M${a} ${a}L${b} ${b}M${b} ${a}L${a} ${b}`} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />
    </svg>
  );
}
