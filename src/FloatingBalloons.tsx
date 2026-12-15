import { useEffect, useRef, useState } from "react";
import { pop } from "./Celebration";

const COLORS = ["#f7a6b8", "#f5c76e", "#b7a5e8", "#9ccfc4", "#ff8fa3", "#ffb38a"];
type B = { id: number; x: number; c: string; rise: number; dur: number };
type P = { id: number; x: number; y: number; c: string };

export default function FloatingBalloons() {
  const [bs, setBs] = useState<B[]>([]);
  const [ps, setPs] = useState<P[]>([]);
  const id = useRef(0);

  useEffect(() => {
    const spawn = () => setBs(cur => cur.length >= 3 ? cur : [...cur, {
      id: ++id.current, x: 6 + Math.random() * 84, c: COLORS[Math.floor(Math.random() * COLORS.length)],
      rise: 35 + Math.random() * 35, dur: 5 + Math.random() * 3
    }]);
    const first = window.setTimeout(spawn, 2500);
    const iv = window.setInterval(spawn, 6500);
    return () => { clearTimeout(first); clearInterval(iv); };
  }, []);

  const burst = (b: B, el: HTMLElement) => {
    const r = el.getBoundingClientRect(), pid = ++id.current;
    setBs(cur => cur.filter(x => x.id !== b.id));
    setPs(cur => [...cur, { id: pid, x: r.left + r.width / 2, y: r.top + r.height / 2, c: b.c }]);
    try { pop(); } catch { /* audio not ready */ }
    window.setTimeout(() => setPs(cur => cur.filter(p => p.id !== pid)), 2800);
  };

  return (
    <div className="fb-layer" aria-hidden="true">
      {bs.map(b => (
        <div key={b.id} className="fb" style={{ left: `${b.x}%`, ["--rise" as string]: `-${b.rise}vh`, animationDuration: `${b.dur}s` }}
          onAnimationEnd={e => burst(b, e.currentTarget)} onClick={e => burst(b, e.currentTarget)}>
          <div className="fb-body" style={{ background: `radial-gradient(circle at 32% 28%, #fff9, ${b.c} 45%)` }} />
          <div className="fb-string" />
        </div>
      ))}
      {ps.map(p => (
        <div key={p.id} className="fp" style={{ left: p.x, top: p.y }}>
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 30}deg`, background: p.c }} />)}
          <div className="fp-text" style={{ ["--c" as string]: p.c }}>Happy Birthday Girls 🎉</div>
        </div>
      ))}
    </div>
  );
}
