import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useStore } from '../../store';
import { btnCss, btnWrapCss, boxCss, fontCss, radiusCss, textCss } from '../../utils/css';
import CrossIcon from './CrossIcon';
import OptionItem from './OptionItem';

const Lottie = lazy(() => import('lottie-react'));

export default function PhonePreview() {
  const { state, step, setStep } = useStore();
  const { content: { questions, thankYou }, style: st } = state;
  const [open, setOpen] = useState(true);
  const [answers, setAnswers] = useState({});
  const [comments, setComments] = useState({});
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const cur = step === 'thank' && thankYou.enabled
    ? 'thank'
    : Math.min(typeof step === 'number' ? step : 0, questions.length - 1);

  const goto = (s) => { clearTimeout(timer.current); setOpen(true); setStep(s); };
  const replay = () => {
    clearTimeout(timer.current);
    setOpen(false); setAnswers({}); setComments({}); setStep(0);
    timer.current = setTimeout(() => setOpen(true), st.appearance.delay * 1000);
  };
  const finish = () => (thankYou.enabled ? setStep('thank') : setOpen(false));

  const submit = (i) => {
    const q = questions[i];
    const picked = answers[q.id] || [];
    const rule = q.logic.find((r) => picked.includes(r.optionId) && q.options.some((o) => o.id === r.optionId));
    let target = rule ? rule.target : 'next';
    if (target !== 'next' && target !== 'thank') {
      const idx = questions.findIndex((x) => x.id === target);
      target = idx >= 0 ? idx : 'next';
    }
    if (target === 'next') target = i + 1 < questions.length ? i + 1 : 'thank';
    target === 'thank' ? finish() : setStep(target);
  };

  const pick = (q, optId) => {
    const multi = st.optionList.layout === 'checkbox';
    setAnswers((a) => {
      const c = a[q.id] || [];
      return { ...a, [q.id]: multi ? (c.includes(optId) ? c.filter((x) => x !== optId) : [...c, optId]) : [optId] };
    });
  };

  const thankAction = () => {
    if (thankYou.redirectType === 'url') {
      if (/^https?:\/\/\S+\.\S+/i.test(thankYou.redirectUrl)) window.open(thankYou.redirectUrl, '_blank', 'noopener,noreferrer');
    } else if (thankYou.redirectType === 'restart') {
      setAnswers({}); setComments({}); setStep(0);
    } else setOpen(false);
  };

  const cross = st.cross.enabled && (
    <div className="p-cross" style={{ margin: boxCss(st.cross.margin) }}>
      <button type="button" aria-label="Close survey" onClick={() => setOpen(false)}
        style={{ width: st.cross.size, height: st.cross.size }}>
        {st.cross.customIcon
          ? <img src={st.cross.customIcon.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          : <CrossIcon variant={st.cross.style} size={st.cross.size} color={st.cross.color} fill={st.cross.fill} stroke={st.cross.stroke} />}
      </button>
    </div>
  );

  const renderQuestion = (i) => {
    const q = questions[i];
    const picked = answers[q.id] || [];
    const cm = st.comment;
    return (
      <>
        {cross}
        <h3 style={textCss(st.title)}>{q.title}</h3>
        {q.subtitle && <p style={textCss(st.subtitle)}>{q.subtitle}</p>}
        <div role={st.optionList.layout === 'checkbox' ? 'group' : 'radiogroup'} className="p-options" style={{ gap: st.optionList.optionSpacing }}>
          {q.options.map((o, k) => (
            <OptionItem key={o.id} text={o.text || `Option ${k + 1}`} selected={picked.includes(o.id)}
              layout={st.optionList.layout} list={st.optionList} sel={st.selected} unsel={st.unselected} onClick={() => pick(q, o.id)} />
          ))}
        </div>
        {q.allowComments && (
          <textarea className="p-comment" placeholder="Additional comments" rows={3} value={comments[q.id] || ''}
            onChange={(e) => setComments((c) => ({ ...c, [q.id]: e.target.value }))}
            style={{
              ...fontCss(cm), color: cm.color, background: cm.bg, textAlign: cm.align,
              border: `${cm.borderWidth}px solid ${cm.borderColor}`, borderRadius: st.optionList.radius,
            }} />
        )}
        <div style={btnWrapCss(st.cta)}>
          <button type="button" style={btnCss(st.cta)} onClick={() => submit(i)}>{q.submitText || 'Submit'}</button>
        </div>
      </>
    );
  };

  const renderThanks = () => {
    const t = st.thankYou;
    const m = thankYou.media;
    const mediaBox = { width: t.image.width, height: t.image.height };
    return (
      <>
        {cross}
        <div className="p-media" style={{ margin: boxCss(t.image.margin) }}>
          {m?.kind === 'image' && <img src={m.src} alt="" style={{ ...mediaBox, objectFit: 'contain' }} />}
          {m?.kind === 'lottie' && (
            <Suspense fallback={<div style={mediaBox} />}>
              <div style={mediaBox}><Lottie animationData={m.data} loop style={{ width: '100%', height: '100%' }} /></div>
            </Suspense>
          )}
          {!m && <div className="p-media-empty" style={mediaBox}>Media</div>}
        </div>
        <h3 style={textCss(t.title)}>{thankYou.title}</h3>
        {thankYou.subtitle && <p style={textCss(t.subtitle)}>{thankYou.subtitle}</p>}
        <div style={btnWrapCss(t.button)}>
          <button type="button" style={btnCss(t.button)} onClick={thankAction}>{thankYou.ctaText || 'Done'}</button>
        </div>
      </>
    );
  };

  return (
    <aside className="preview" aria-label="Live mobile preview">
      <div className="preview-bar">
        <div className="steps" role="tablist" aria-label="Preview page">
          {questions.map((q, i) => (
            <button key={q.id} role="tab" aria-selected={cur === i} className={cur === i ? 'active' : ''} onClick={() => goto(i)}>Q{i + 1}</button>
          ))}
          {thankYou.enabled && <button role="tab" aria-selected={cur === 'thank'} className={cur === 'thank' ? 'active' : ''} onClick={() => goto('thank')}>Thanks</button>}
        </div>
        <button type="button" className="btn" onClick={replay}>Replay</button>
      </div>

      <div className="phone">
        <div className="notch" />
        <div className="screen">
          <div className="fake-app" aria-hidden>
            <b /><i /><i /><u /><i /><i /><u /><i />
          </div>
          {open && (
            <>
              <div className="backdrop" style={{ background: st.appearance.backdropColor, opacity: st.appearance.backdropOpacity / 100 }} />
              <div className="sheet-wrap">
                <div className="sheet" role="dialog" aria-modal="false" aria-label="Survey"
                  style={{ background: st.appearance.bg, borderRadius: radiusCss(st.appearance.radius) }}>
                  {cur === 'thank' ? renderThanks() : renderQuestion(cur)}
                </div>
              </div>
            </>
          )}
          {!open && <div className="closed-note">Survey closed. Press Replay to show it again{st.appearance.delay ? ` after ${st.appearance.delay}s` : ''}.</div>}
        </div>
      </div>
    </aside>
  );
}
