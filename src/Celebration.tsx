import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const COLORS = ["#f7a6b8", "#f5c76e", "#b7a5e8", "#9ccfc4", "#ff8fa3", "#ffd6a5"];
let ac: AudioContext | null = null;
export const unlockAudio = (): AudioContext => {
  if (!ac) ac = new AudioContext();
  if (ac.state === "suspended") void ac.resume();
  return ac;
};

export const pop = () => {
  const c = unlockAudio(), o = c.createOscillator(), g = c.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(500 + Math.random() * 350, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(60, c.currentTime + 0.12);
  g.gain.setValueAtTime(0.3, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.14);
  o.connect(g); g.connect(c.destination);
  o.start(); o.stop(c.currentTime + 0.15);
};

const horn = () => {
  const c = unlockAudio();
  [0, 0.22].forEach((d) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(330, c.currentTime + d);
    o.frequency.linearRampToValueAtTime(520, c.currentTime + d + 0.16);
    g.gain.setValueAtTime(0.12, c.currentTime + d);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d + 0.2);
    o.connect(g); g.connect(c.destination);
    o.start(c.currentTime + d); o.stop(c.currentTime + d + 0.22);
  });
};

const cheer = () => {
  const c = unlockAudio();
  const len = c.sampleRate * 2.2;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (Math.random() > 0.5 ? 1 : 0.4);
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  src.buffer = buf; f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.6;
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.18, c.currentTime + 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 2.1);
  src.connect(f); f.connect(g); g.connect(c.destination);
  src.start();
};

const SONG: [number, number][] = [
  [7, .75], [7, .25], [9, 1], [7, 1], [12, 1], [11, 2],
  [7, .75], [7, .25], [9, 1], [7, 1], [14, 1], [12, 2],
  [7, .75], [7, .25], [19, 1], [16, 1], [12, 1], [11, 1], [9, 1],
  [17, .75], [17, .25], [16, 1], [12, 1], [14, 1], [12, 2]
];
const song = (): (() => void) => {
  const c = unlockAudio(), beat = 0.42, nodes: OscillatorNode[] = [];
  let t = c.currentTime + 0.5;
  SONG.forEach(([semi, beats]) => {
    const hz = 261.63 * Math.pow(2, semi / 12);
    [["sine", 0.16, 1], ["triangle", 0.05, 2]].forEach(([type, vol, mult]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type as OscillatorType; o.frequency.value = hz * (mult as number);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol as number, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + beats * beat * 0.95);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + beats * beat);
      nodes.push(o);
    });
    t += beats * beat;
  });
  return () => nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } });
};

function Balloon({ b }: { b: { id: number; x: number; c: string; d: number; h: number } }) {
  const dur = 2.4 + b.h / 25;
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => { setPopped(true); pop(); }, (b.d + dur) * 1000);
    return () => window.clearTimeout(t);
  }, [b.d, dur]);
  return (
    <div className="pb-slot" style={{ left: `${b.x}%` }}>
      {!popped ? (
        <motion.div className="pb" style={{ background: b.c }}
          initial={{ y: 0 }} animate={{ y: `-${b.h}vh`, x: [0, 14, -14, 8] }}
          transition={{ duration: dur, delay: b.d, ease: "easeOut" }} />
      ) : (
        <div className="pb-burst" style={{ bottom: `${b.h}vh` }}>
          {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 40}deg`, background: b.c }} />)}
        </div>
      )}
    </div>
  );
}

function Party() {
  const balloons = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i, x: 3 + Math.random() * 92, c: COLORS[i % COLORS.length], d: Math.random() * 1.4, h: 35 + Math.random() * 50
  })), []);
  const bits = useMemo(() => Array.from({ length: 130 }, (_, i) => {
    const left = i % 2 === 0, ang = (25 + Math.random() * 50) * Math.PI / 180, dist = 40 + Math.random() * 60;
    return {
      id: i, left, c: COLORS[i % COLORS.length], dx: (left ? 1 : -1) * Math.cos(ang) * dist,
      dy: -Math.sin(ang) * dist, r: Math.random() * 720 - 360, d: Math.random() * 0.25, w: 6 + Math.random() * 6
    };
  }), []);
  const fireworks = useMemo(() => Array.from({ length: 7 }, (_, i) => ({
    id: i, x: 10 + Math.random() * 80, y: 12 + Math.random() * 40, d: 1.2 + i * 0.9, c: COLORS[i % COLORS.length]
  })), []);
  const text = "Happy Birthday";
  return (
    <div className="party" aria-hidden="true">
      <div className="party-flash" />
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="streamer" style={{ left: `${6 + i * 11}%`, background: COLORS[i % COLORS.length], animationDelay: `${i * 0.12}s` }} />
      ))}
      {bits.map((p) => (
        <i key={p.id} className="shot" style={{
          [p.left ? "left" : "right"]: 0, background: p.c, width: p.w, height: p.w * 1.6, animationDelay: `${p.d}s`,
          ["--dx" as string]: `${p.dx}vw`, ["--dy" as string]: `${p.dy}vh`, ["--r" as string]: `${p.r}deg`
        }} />
      ))}
      {fireworks.map((f) => (
        <div key={f.id} className="fw" style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `${f.d}s` }}>
          {Array.from({ length: 16 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 22.5}deg`, background: f.c, animationDelay: `${f.d}s` }} />)}
        </div>
      ))}
      {balloons.map((b) => <Balloon key={b.id} b={b} />)}
      <motion.div className="party-banner" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 11, times: [0, 0.04, 0.88, 1] }}>
        <div className="pt-row">
          {text.split("").map((ch, i) => (
            <motion.span key={i} initial={{ y: -90, opacity: 0, rotate: -25 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 9, delay: 0.5 + i * 0.07 }}>{ch === " " ? "\u00A0" : ch}</motion.span>
          ))}
        </div>
        <motion.div className="pt-name" initial={{ scale: 0 }} animate={{ scale: [0, 1.25, 1] }} transition={{ delay: 1.9, duration: 0.7 }}>Girls 🎂</motion.div>
      </motion.div>
    </div>
  );
}

export default function Celebration({ burst }: { burst: number }) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!burst) return;
    setLive(true);
    horn(); cheer();
    const stop = song();
    const t = window.setTimeout(() => setLive(false), 12500);
    return () => { window.clearTimeout(t); stop(); };
  }, [burst]);
  return live ? <Party key={burst} /> : null;
}

export function SparkleTrail() {
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 60) return;
      last = now;
      const s = document.createElement("span");
      s.className = "trail";
      s.textContent = ["✦", "✧", "♡"][Math.floor(Math.random() * 3)];
      s.style.left = `${e.clientX}px`; s.style.top = `${e.clientY}px`;
      s.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 800);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}
