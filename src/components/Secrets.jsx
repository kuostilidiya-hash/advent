import { useState } from 'react';
import { secretCards } from '../data/advent.js';

// Конверты на нижнем ярусе: проценты сцены (десктоп --x/--y, мобилка --mx/--my)
const PLACES = [
  { '--x': '31.7%', '--y': '82.6%', '--h': '7.4%', '--mx': '32.9%', '--my': '86.1%', '--mh': '10%' },
  { '--x': '68.8%', '--y': '82.6%', '--h': '7.4%', '--mx': '70.8%', '--my': '86.1%', '--mh': '10%' },
];

export function SecretToys({ count, code, onOpen }) {
  return secretCards.map((s, i) => {
    const open = s.id === 'secret1' ? count >= 5 : code;
    const hint = s.id === 'secret1' ? 'открой 5 окон' : 'введи код';
    return (
      <button key={s.id} className={`item secret ${open ? '' : 'locked'}`} style={PLACES[i]} aria-disabled={!open}
        title={open ? s.title : hint} aria-label={open ? s.title : hint} onClick={() => open && onOpen(s)}>
        <img src="assets/envelope.svg" alt="" />{!open && <span className="lock" aria-hidden="true">🔒</span>}
      </button>
    );
  });
}

export default function CodeForm({ onCode }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const ok = value.trim().toUpperCase() === 'СЛР';
    setError(!ok);
    if (ok) onCode();
  };
  return (
    <section className="codeform text-center text-white text-sm my-6" aria-label="Код для секретки">
      <div className="code-instruction">
        <span className="code-instruction-icon" aria-hidden="true">!</span>
        <p>Кликай по игрушкам — открой окошки по датам.<br />Введи код из подсказки, чтобы открыть второй бонус.</p>
      </div>
      <form onSubmit={submit} className="flex justify-center gap-4">
        <input className="code" value={value} onChange={(e) => setValue(e.target.value)} aria-label="Код для секретки" placeholder="Код" />
        <button className="btn px-4">Открыть</button>
      </form>
      {error && <p className="mt-2" role="alert">Код не подошёл</p>}
    </section>
  );
}
