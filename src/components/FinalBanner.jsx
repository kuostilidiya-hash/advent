import { Close } from './Modal.jsx';

const LIGHTS = ['#ff0004', '#f2c14e', '#00c814', '#0400ff', '#ff0004', '#f2c14e', '#00c814', '#0400ff', '#ff0004', '#f2c14e'];

export default function FinalBanner({ onClose }) {
  return (
    <aside className="banner mx-auto mt-4 max-w-md" role="status">
      <div className="twinkles" aria-hidden="true">{LIGHTS.map((c, i) => <i key={i} style={{ color: c }} />)}</div>
      <Close onClick={onClose} />
      <p>🎄 Адвент завершён! Все окошки открыты. Возвращайся к любому факту или пройди тесты во флажках.</p>
    </aside>
  );
}
