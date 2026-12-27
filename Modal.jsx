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
  return (
    <Shell onClose={onClose}>
      <div className="modal">
        <div className="inner">
          <Close onClick={onClose} />
          {card.title && <h2>{card.title}</h2>}
          <p>{card.body}</p>
          {links.map((l) => <a key={l.url} className="link" href={l.url} target="_blank" rel="noopener">{l.label}</a>)}
          {children}
        </div>
      </div>
    </Shell>
  );
}
