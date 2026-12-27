import { useEffect, useRef, useState } from 'react';
import Tree from './components/Tree.jsx';
import Modal from './components/Modal.jsx';
import CodeForm, { SecretToys } from './components/Secrets.jsx';
import FinalBanner from './components/FinalBanner.jsx';
import { adventDays } from './data/advent.js';

const DEV_MODE = true; // перед деплоем: false
const PREVIEW = new URLSearchParams(window.location.search).get('preview') === 'all';
const day = (d) => new Date(`${d}T00:00:00`);
const isUnlocked = (date) => DEV_MODE || PREVIEW || day(date) <= new Date();
const END = day('2027-01-13'); // «позже 12.01»

function useStored(key, init) {
  const [v, set] = useState(() => {
    try { return JSON.parse(localStorage.getItem('advent:' + key)) ?? init; } catch { return init; }
  });
  useEffect(() => { try { localStorage.setItem('advent:' + key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, set];
}

export default function App() {
  const [opened, setOpened] = useStored('opened', []);
  const [flipped, setFlipped] = useStored('flipped', []);
  const [quiz, setQuiz] = useStored('quiz', {});
  const [code, setCode] = useStored('code', false);
  const [secrets, setSecrets] = useStored('secrets', []);
  const [bannerClosed, setBannerClosed] = useStored('bannerClosed', false);
  const [noAnim, setNoAnim] = useStored('noAnim', false);
  const [devDone, setDevDone] = useState(false);
  const [card, setCard] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const scene = useRef(null);
  const finished = devDone || new Date() >= END;
  const unlocked = (d) => finished || isUnlocked(d.date);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const missed = adventDays.filter((d) => unlocked(d) && day(d.date) < today && !opened.includes(d.id));
  const left = Math.max(0, Math.round((day('2027-01-12') - today) / 864e5));
  const add = (set, id) => set((a) => (a.includes(id) ? a : [...a, id]));
  const open = (d) => { add(setOpened, d.id); setCard(d); };

  useEffect(() => {
    if (noAnim) return;
    let last = window.scrollY, timer;
    const move = (x) => { if (scene.current) scene.current.style.transform = `translateX(${x}px)`; };
    const onScroll = () => {
      move(Math.max(-5, Math.min(5, (window.scrollY - last) * 0.05)));
      last = window.scrollY;
      clearTimeout(timer); timer = setTimeout(() => move(0), 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); move(0); };
  }, [noAnim]);

  const reset = () => {
    setOpened([]); setFlipped([]); setQuiz({}); setCode(false); setSecrets([]); setConfirm(false);
  };

  return (
    <main className={`page min-h-screen overflow-x-hidden px-2 pb-10 ${noAnim ? 'no-anim' : ''}`}>
      <div className="snow left" aria-hidden="true" /><div className="snow right" aria-hidden="true" />
      <img className="flakes" src="assets/flakes.png" alt="" />
      <h1 className="title" aria-label="С новым годом и Рождеством">
        <span className="narrow">С новым годом <br />и Рождеством</span>
        <svg viewBox="0 0 2284 400" aria-hidden="true">
          <text x="105" y="295" textLength="1045" lengthAdjust="spacingAndGlyphs">С новым годом</text>
          <text x="1255" y="295" textLength="915" lengthAdjust="spacingAndGlyphs">и Рождеством</text>
        </svg>
      </h1>
      <div className="status">
      <p className="text-center text-white text-sm mt-2">
        открыто {opened.length} из {adventDays.length} · до 12.01.2027: {left} дн.
      </p>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {missed.length > 0 && <button className="ghost" onClick={() => open(missed[0])}>открыть пропущенные</button>}
        {DEV_MODE && !finished && <button className="ghost" onClick={() => setDevDone(true)}>завершить адвент (dev)</button>}
      </div>
      </div>
      <div className="final">
      {finished && !bannerClosed && <FinalBanner onClose={() => setBannerClosed(true)} />}
      {finished && <div className="text-center mt-3"><button className="btn px-6" onClick={() => setConfirm(true)}>Сбросить прогресс</button></div>}
      </div>

      <Tree sceneRef={scene} unlocked={unlocked} onOpen={open} pulse={!finished}
        flipped={flipped} onFlip={(id) => add(setFlipped, id)}
        quiz={quiz} onAnswer={(id, i) => setQuiz((q) => ({ ...q, [id]: i }))}>
        <SecretToys count={opened.length} code={code}
          onOpen={(s) => { add(setSecrets, s.id); setCard(s); }} />
      </Tree>

      <CodeForm onCode={() => setCode(true)} />
      <label className="flex justify-center items-center gap-2 text-white text-sm min-h-[44px]">
        <input type="checkbox" checked={noAnim} onChange={(e) => setNoAnim(e.target.checked)} />
        выключить анимации
      </label>

      {card && <Modal card={card} onClose={() => setCard(null)} />}
      {confirm && (
        <Modal onClose={() => setConfirm(false)} card={{ body: 'Точно сбросить? Прогресс тестов и прочтения обнулится.' }}>
          <div className="flex gap-2 mt-3">
            <button className="btn flex-1" onClick={reset}>Сбросить прогресс</button>
            <button className="ghost dark flex-1" onClick={() => setConfirm(false)}>Отмена</button>
          </div>
        </Modal>
      )}
    </main>
  );
}
