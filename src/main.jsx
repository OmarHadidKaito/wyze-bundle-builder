import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { X } from 'lucide-react';
import Builder from './Builder.jsx';
import Review from './Review.jsx';
import { loadBundle, money, selection, storageKey, totals } from './bundle.js';
import './styles.css';

function Modal({ content, close }) {
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);
  return <dialog ref={dialog} onClose={close} aria-labelledby="dialog-title">
    <button className="close" aria-label="Close dialog" onClick={() => dialog.current.close()}><X size={20}/></button>
    <h2 id="dialog-title">{content.title}</h2><p>{content.text}</p>
    <button className="next" onClick={() => dialog.current.close()}>Back to builder</button>
  </dialog>;
}

function App() {
  const [bundle, setBundle] = useState(loadBundle);
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const lines = selection(bundle.quantities);

  function update(transform) {
    setBundle(transform);
    setNotice('');
  }
  function adjust(key, delta) {
    update(prev => ({ ...prev, quantities: { ...prev.quantities, [key]: Math.max(0, prev.quantities[key] + delta) } }));
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(bundle));
      setNotice('System saved on this device.');
    } catch {
      setNotice('Saving failed. Allow browser storage and try again.');
    }
  }
  return <>
    <main className="wrap">
      <h1>Let’s get started!</h1>
      <div className="layout">
        <Builder {...{ bundle, lines, adjust }}
          toggle={open => update(prev => ({ ...prev, open }))}
          choose={(id, value) => update(prev => ({ ...prev, active: { ...prev.active, [id]: value } }))}
          onDetails={p => setModal({ title: p.name, text: p.details })}
          review={() => document.getElementById('review').focus()} />
        <Review {...{ lines, adjust, notice }} onSave={save}
          onCheckout={() => setModal({ title: 'Review complete', text: 'Your configured system totals ' + money(totals(lines).price) + '. This prototype checkout does not place an order.' })}/>
      </div>
    </main>
    {modal && <Modal content={modal} close={() => setModal(null)}/>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
