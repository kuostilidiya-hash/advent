import { useEffect, useRef, useState } from 'react';

export function Shell({ onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className="shell" onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}>
      {children}
    </dialog>
  );
}

export const Close = ({ onClick }) => (
  <button className="close" onClick={onClick} aria-label="Закрыть"><img src="assets/icon-close.png" alt="" /></button>
);

export function Quiz({ card, answer, onAnswer }) {
  const [pick, setPick] = useState(null);
  const done = answer !== undefined;
  const chosen = done ? answer : pick;
  return (
    <fieldset>
      <legend>{card.question}</legend>
      {card.options.map((o, i) => (
        <label key={o.text} className={`option ${done && o.correct ? 'ok' : ''} ${done && !o.correct && chosen === i ? 'bad' : ''}`}>
          <input type="radio" name={card.id} checked={chosen === i} disabled={done} onChange={() => setPick(i)} />
          <span>{o.text}{done && o.correct && <span className="sr-only"> (верно)</span>}</span>
        </label>
      ))}
      <button className="btn w-full mt-2" disabled={done || pick === null} onClick={() => onAnswer(pick)}>Ответить</button>
      {done && <p className="mt-3" role="status">{card.explain}</p>}
    </fieldset>
  );
}

export default function Modal({ card, onClose, children }) {
  const links = card.links ?? (card.videoUrl ? [{ label: 'Видео', url: card.videoUrl }] : []);
  const isSecret2 = card.id === 'secret2';
  const trackListStyle = {
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    lineHeight: 1.5,
    listStyle: 'none',
    margin: '0 0 12px',
    padding: 0,
  };
  return (
    <Shell onClose={onClose}>
      <div className="modal">
        <div className="inner">
          <Close onClick={onClose} />
          {card.title && <h2>{card.title}</h2>}
          {isSecret2 ? (
            <div style={{ maxHeight: '60vh', overflowY: 'auto', clear: 'both' }}>
              <p>{card.body}</p>
              <h3>🌍 Мировые</h3>
              <ul style={trackListStyle}>
                {card.tracks.world.map((track) => <li key={track}>{track}</li>)}
              </ul>
              <h3>🇷🇺 Русские</h3>
              <ul style={trackListStyle}>
                {card.tracks.ru.map((track) => <li key={track}>{track}</li>)}
              </ul>
            </div>
          ) : (
            <>
              <p>{card.body}</p>
              {card.hint && <p style={{ marginTop: '16px', fontSize: '13px', fontStyle: 'italic' }}>{card.hint}</p>}
            </>
          )}
          {links.map((l) => <a key={l.url} className="link" href={l.url} target="_blank" rel="noopener">{l.label}</a>)}
          {children}
        </div>
      </div>
    </Shell>
  );
}
