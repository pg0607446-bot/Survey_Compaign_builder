export const uid = () => Math.random().toString(36).slice(2, 9);

export const FONTS = ['Inter', 'Poppins', 'Roboto', 'Playfair Display', 'Georgia', 'Arial', 'Verdana', 'Courier New'];
export const WEIGHTS = [300, 400, 500, 600, 700, 800];

const box = (top = 0, bottom = 0, left = 0, right = 0) => ({ top, bottom, left, right });
const corners = (v) => ({ tl: v, tr: v, bl: v, br: v });

const text = (o = {}) => ({
  color: '#111827', fontFamily: 'Inter', fontSize: 16, fontWeight: 400,
  bold: false, italic: false, underline: false, align: 'left', margin: box(), ...o,
});
const optionState = (o = {}) => ({
  borderColor: '#d1d5db', color: '#111827', bg: '#ffffff', borderWidth: 1,
  fontFamily: 'Inter', fontSize: 15, fontWeight: 400,
  bold: false, italic: false, underline: false, align: 'left', ...o,
});
const button = (o = {}) => ({
  fullWidth: true, borderColor: '#2748e8', color: '#ffffff', bg: '#2748e8',
  fontFamily: 'Inter', fontSize: 16, fontWeight: 600, bold: false, italic: false, underline: false,
  height: 48, width: 200, borderWidth: 0, radius: corners(12), align: 'center', margin: box(18, 0, 0, 0), ...o,
});

export const makeQuestion = (n) => ({
  id: uid(),
  title: `Question ${n} title`,
  subtitle: 'Pick the answer that fits best.',
  options: [{ id: uid(), text: 'Option 1' }, { id: uid(), text: 'Option 2' }],
  allowComments: false,
  logic: [], // [{ id, optionId, target: 'next' | 'thank' | <questionId> }]
  submitText: 'Submit',
});

export const defaultState = () => ({
  content: {
    pageCount: 3,
    questions: [1, 2, 3].map(makeQuestion),
    thankYou: {
      enabled: true,
      media: null, // { kind: 'image' | 'lottie', src?, data?, name }
      title: 'Thank you!',
      subtitle: 'Your response has been recorded.',
      ctaText: 'Done',
      redirectType: 'close', // close | restart | url
      redirectUrl: 'https://',
    },
  },
  style: {
    appearance: {
      bg: '#ffffff', radius: corners(20), delay: 2, backdropColor: '#0f172a', backdropOpacity: 55,
    },
    title: text({ fontSize: 20, fontWeight: 700, margin: box(0, 6, 0, 0) }),
    subtitle: text({ fontSize: 14, color: '#6b7280', margin: box(0, 16, 0, 0) }),
    optionList: { layout: 'radio', height: 46, bulletSpacing: 10, optionSpacing: 10, radius: 10 },
    selected: optionState({ borderColor: '#2748e8', color: '#1b34b3', bg: '#eef1ff', borderWidth: 2, fontWeight: 600 }),
    unselected: optionState(),
    comment: optionState({ fontSize: 14 }),
    cta: button(),
    cross: {
      enabled: true, style: 'circle', customIcon: null,
      color: '#374151', fill: '#f3f4f6', stroke: '#e5e7eb', size: 28, margin: box(0, 8, 0, 0),
    },
    thankYou: {
      title: text({ fontSize: 24, fontWeight: 700, align: 'center', margin: box(8, 6, 0, 0) }),
      subtitle: text({ fontSize: 14, color: '#6b7280', align: 'center', margin: box(0, 8, 0, 0) }),
      image: { width: 120, height: 120, margin: box(8, 8, 0, 0) },
      button: button({ margin: box(12, 0, 0, 0) }),
    },
  },
});
