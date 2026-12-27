import { useEffect, useState } from 'react';
import { Shell, Close, Quiz } from './Modal.jsx';

export default function GarlandFlag({ card, style, read, onFlip, answer, onAnswer }) {
  const [open, setOpen] = useState(false);
  const [turned, setTurned] = useState(false);
  useEffect(() => {
    if (!open) return setTurned(false);
    const t = setTimeout(() => setTurned(true), 50);
    return () => clearTimeout(t);
  }, [open]);
  const kind = { quiz: 'тест', fact: 'факт', tip: 'лайфхак' }[card.type];
  return (
    <>
      <button className="item flag" style={style} aria-label={`Флажок: ${kind}${read ? ', прочитан' : ''}`}
        onClick={() => { setOpen(true); onFlip(card.id); }}>
        <span className={`pennant ${card.color}`} />
      </button>
      {open && (
        <Shell onClose={() => setOpen(false)}>
          <div className={`flip ${turned ? 'turned' : ''}`}>
            <div className={`face front ${card.color}`} aria-hidden="true" />
            <div className={`face back ${card.color}`}>
              <div className="paper">
                <div className="inner">
                  <Close onClick={() => setOpen(false)} />
                  {card.type === 'quiz'
                    ? <Quiz card={card} answer={answer} onAnswer={(i) => onAnswer(card.id, i)} />
                    : <>
                        <h2>{card.title}</h2>
                        {card.items
                          ? card.items.map((line, i) => (
                              <div key={i} className="flag-line">
                                <span className="flag-cross">❌</span>
                                <span className="flag-text">{line}</span>
                              </div>
                            ))
                          : <p>{card.body}</p>}
                      </>}
                </div>
              </div>
            </div>
          </div>
        </Shell>
      )}
    </>
  );
}
