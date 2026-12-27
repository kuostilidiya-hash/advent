import { useState } from 'react';
import GarlandFlag from './GarlandFlag.jsx';
import { adventDays, garlandCards } from '../data/advent.js';

// Координаты сняты с desktop-overview.png. Сцена: x 462..1782, y 260..1640
const px = (x) => `${((x - 462) / 13.2).toFixed(2)}%`;
const py = (y) => `${((y - 260) / 13.8).toFixed(2)}%`;
// Мобильный макет 440px: те же форматы, координаты в его пикселях
const M_TOYS = {
  'laryngoscope.png': [165, 415, 83], 'iv-blood.png': [273, 432, 110], 'ampoule.png': [94, 553, 86],
  'stethoscope.png': [166, 571, 73], 'pulseox.png': [247, 572, 68], 'syringe.png': [353, 602, 93],
  'heart.png': [58, 646, 75], 'monitor.png': [175, 684, 56], 'firstaid.png': [301, 663, 66],
  'vial.png': [67, 734, 68], 'nda.png': [247, 772, 64], 'tubes.png': [361, 738, 59],
};
const M_FLAGS = { // [центр x, верх, ширина, наклон]
  red: [[157, 507, 48, 34], [293, 621, 48, -32], [123, 730, 48, 33]],
  blue: [[215, 531, 47, 10], [206, 642, 47, -5], [195, 759, 48, 11]],
  yellow: [[275, 538, 48, 2], [131, 644, 48, 3], [299, 758, 48, -8]],
};
const TILT = { 'syringe.png': '-8deg', 'tubes.png': '-15deg' };
const mx = (x) => `${((x + 57.2) / 5.544).toFixed(2)}%`;
const my = (y) => `${((y - 309) / 5.796).toFixed(2)}%`;

const TOYS = { // [центр x, верх, высота]
  'laryngoscope.png': [1000, 559, 193], 'iv-blood.png': [1203, 552, 244], 'ampoule.png': [832, 844, 158],
  'stethoscope.png': [1037, 822, 159], 'pulseox.png': [1256, 860, 122], 'syringe.png': [1425, 946, 193],
  'heart.png': [855, 1054, 172], 'monitor.png': [1064, 1082, 122], 'firstaid.png': [1285, 1139, 120],
  'vial.png': [765, 1226, 136], 'nda.png': [1190, 1336, 104], 'tubes.png': [1447, 1266, 128],
};
const FLAGS = { // [центр x, верх, ширина, наклон]
  red: [[990, 732, 66, 14], [1305, 985, 70, -18], [925, 1246, 90, 24]],
  blue: [[1095, 782, 58, 10], [1117, 1041, 64, -4], [1088, 1318, 80, 8]],
  yellow: [[1222, 804, 54, 1], [930, 1053, 62, 2], [1288, 1319, 78, -7]],
};
const LIGHTS = '1112,545,b 1137,695,y 940,732,g 1252,737,r 1310,798,b 1297,913,g 893,1033,r 1095,1020,y 765,1100,y 1165,1147,g 1385,1180,r 828,1305,r 1045,1288,y 1222,1280,b 1395,1378,g';
const COLORS = { r: '#ff0004', g: '#00ff15', b: '#0400ff', y: '#fff200' };
const snowPositions = [
  { desktop: [990, 700], mobile: [150, 420], scale: 0.9 },
  { desktop: [1220, 805], mobile: [292, 475], scale: 1.1 },
  { desktop: [930, 930], mobile: [106, 530], scale: 0.7 },
  { desktop: [1260, 990], mobile: [250, 575], scale: 1.2 },
  { desktop: [850, 1120], mobile: [94, 675], scale: 0.8 },
  { desktop: [1160, 1190], mobile: [300, 735], scale: 1 },
  { desktop: [1040, 1320], mobile: [198, 780], scale: 0.65 },
];

function Toy({ d, locked, pulse, onOpen }) {
  const [shake, setShake] = useState(false);
  const [x, y, h] = TOYS[d.asset];
  const [a, b, c] = M_TOYS[d.asset];
  const when = new Date(`${d.date}T00:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  return (
    <button className={`item toy ${locked ? 'locked' : ''}`} aria-disabled={locked}
      aria-label={locked ? `вернись ${when}` : d.title}
      style={{ '--x': px(x), '--y': py(y), '--h': `${h / 13.8}%`,
        '--mx': mx(a), '--my': my(b), '--mh': `${c / 5.796}%`, '--t': TILT[d.asset] ?? '0deg' }}
      onClick={() => { setShake(true); if (!locked) onOpen(d); }}>
      <span className={`hang ${pulse ? 'pulse' : ''}`}>
        <img src={`assets/toys/${d.asset}`} alt={d.title} className={shake ? 'shake' : ''}
          onAnimationEnd={() => setShake(false)} />
      </span>
      {locked && <><span className="lock" aria-hidden="true">🔒</span><span className="tip">вернись {when}</span></>}
    </button>
  );
}

export default function Tree({ sceneRef, unlocked, onOpen, pulse, flipped, onFlip, quiz, onAnswer, children }) {
  const seen = {};
  return (
    <div className="wrap">
      <div className="scene" ref={sceneRef}>
        <img className="tree" src="assets/tree.png" alt="Новогодняя ёлка" />
        <img className="star" src="assets/star.png" alt="Звезда на верхушке" />
        <svg className="strings" viewBox="462 260 1320 1380" aria-hidden="true">
          <path d="M952 698Q1060 825 1300 806M860 1047Q950 1062 1100 1048T1373 935M868 1218Q1010 1350 1210 1330T1412 1278" />
        </svg>
        {snowPositions.map((position, index) => (
          <img key={index} className="snow-patch" src="/assets/snow-patch.png" alt=""
            style={{ '--sx': px(position.desktop[0]), '--sy': py(position.desktop[1]),
              '--msx': mx(position.mobile[0]), '--msy': my(position.mobile[1]),
              '--scale': position.scale }} />
        ))}
        {LIGHTS.split(' ').map((s) => {
          const [x, y, c] = s.split(',');
          return <i key={s} className="light" style={{ left: px(+x), top: py(+y), color: COLORS[c] }} />;
        })}
        {adventDays.map((d) => (
          <Toy key={d.id} d={d} locked={!unlocked(d)} onOpen={onOpen}
            pulse={pulse && d.id === 1 && unlocked(d)} />
        ))}
        {garlandCards.map((c) => {
          const n = (seen[c.color] = (seen[c.color] ?? -1) + 1);
          const i = garlandCards.indexOf(c);
          const [x, y, w, r] = FLAGS[c.color][n];
          const [a, b, mw, mr] = M_FLAGS[c.color][n];
          return (
            <GarlandFlag key={c.id} card={c} read={flipped.includes(c.id)} onFlip={onFlip}
              answer={quiz[c.id]} onAnswer={onAnswer}
              style={{ '--x': px(x), '--y': py(y), '--w': `${w / 13.2}%`, '--r': `${r}deg`,
                '--delay': `${-i * 0.45}s`,
                '--mx': mx(a), '--my': my(b), '--mw': `${mw / 5.544}%`, '--mr': `${mr}deg` }} />
          );
        })}
        {children}
      </div>
    </div>
  );
}
