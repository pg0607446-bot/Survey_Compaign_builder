import { useState } from 'react';
import { useStore } from './store';
import ContentPanel from './components/content/ContentPanel';
import StylingPanel from './components/styling/StylingPanel';
import PhonePreview from './components/preview/PhonePreview';

export default function App() {
  const [tab, setTab] = useState('content');
  const { reset } = useStore();
  return (
    <div className="app">
      <header className="topbar">
        <h1>Survey campaign builder</h1>
        <button type="button" className="btn ghost" onClick={() => { if (window.confirm('Reset everything to the defaults?')) reset(); }}>Reset</button>
      </header>
      <main className="layout">
        <div className="editor">
          <div className="tabs" role="tablist">
            {['content', 'styling'].map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
                {t === 'content' ? 'Content' : 'Styling'}
              </button>
            ))}
          </div>
          <div className="editor-scroll" role="tabpanel">
            {tab === 'content' ? <ContentPanel /> : <StylingPanel />}
          </div>
        </div>
        <PhonePreview />
      </main>
    </div>
  );
}
