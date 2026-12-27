import { useEffect, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { photos } from './data/memories';
import './styles/collection.css';

type Props = { index: number; onChange: (dir: number) => void; onSelect: (i: number) => void; onClose: () => void };

export default function Collection({ index, onChange, onSelect, onClose }: Props) {
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const startX = useRef(0);
  const n = photos.length;
  useEffect(() => {
    if (!playing || held) return;
    const t = setTimeout(() => onChange(1), 2800);
    return () => clearTimeout(t);
  }, [index, playing, held]);
  const slots = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <div className="ring" role="dialog" aria-modal="true" aria-label="Photo collection">
      <button className="ring-close" onClick={onClose} aria-label="Close"><X /></button>
      <h2>EMI</h2>
      <div className="ring-stage"
        onPointerDown={e => { startX.current = e.clientX; setHeld(true); }}
        onPointerCancel={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        onPointerUp={e => {
          setHeld(false);
          const d = e.clientX - startX.current;
          if (Math.abs(d) > 40) return onChange(d < 0 ? 1 : -1);
          const slot = (e.target as HTMLElement).dataset.slot;
          if (slot && slot !== '0') onSelect((index + Number(slot) + n) % n);
        }}>
        {slots.map(o => {
          const i = (index + o + n) % n;
          return (
            <div key={i} data-slot={o} className={`ring-card ${o === 0 ? 'mid' : ''}`} style={{ ['--o' as string]: o }}>
              <img src={photos[i].src} alt={o === 0 ? `Emi, photograph ${i + 1}` : ''} draggable={false} />
            </div>
          );
        })}
        <span className="ring-curve top" /><span className="ring-curve bottom" />
      </div>
      <p key={index}>{photos[index].caption}</p>
      <div className="ring-controls">
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
        <span>{index + 1} / {n}</span>
      </div>
    </div>
  );
}
