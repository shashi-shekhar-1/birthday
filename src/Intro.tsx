import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { unlockAudio } from "./Celebration";

const ok = (s: string) => {
  const t = s.toLowerCase().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ").trim();
  return t === "happy birthday to myself" || t === "happy birthday to me";
};

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const [val, setVal] = useState("");
  const [err, setErr] = useState(false);
  const [shake, setShake] = useState(0);
  const [opening, setOpening] = useState(false);
  const petals = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    id: i, x: Math.random() * 100, d: Math.random() * 9, s: 10 + Math.random() * 14, t: 9 + Math.random() * 8,
    c: ["🌸", "✿", "❀", "💐", "♡","🎉"][i % 5]
  })), []);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    unlockAudio();
    if (ok(val)) {
      setErr(false); setOpening(true);
      window.setTimeout(onEnter, 1300);
    } else { setErr(true); setShake(v => v + 1); }
  };

  return (
    <motion.div className="intro-screen intro2" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: .8 }}>
      <div className="aurora a1" /><div className="aurora a2" /><div className="aurora a3" />
      <div className="petal-rain" aria-hidden="true">
        {petals.map(p => <span key={p.id} style={{ left: `${p.x}%`, animationDelay: `-${p.d}s`, animationDuration: `${p.t}s`, fontSize: p.s }}>{p.c}</span>)}
      </div>
      <motion.div key={shake} className="glass-card" initial={{ y: 40, opacity: 0, scale: .94 }}
        animate={err ? { x: [0, -12, 12, -9, 9, -4, 0], y: 0, opacity: 1, scale: 1 } : { y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: err ? .5 : .9, type: err ? "tween" : "spring", stiffness: 70 }}>
        <div className="gc-ring" />
        <div className="tiny-kicker"><Sparkles size={14} /> A LITTLE BIRTHDAY MAGIC <Sparkles size={14} /></div>
        <div className={`env3d ${opening ? "open" : ""}`}>
          <div className="env-back" /><div className="env-letter"><Heart size={18} fill="currentColor" /></div>
          <div className="env-front" /><div className="env-flap" /><div className="env-seal">♥</div>
        </div>
        <p className="script-line">psst… this is for you</p>
        <h1>Hey, Girls<span className="pink-dot">.</span></h1>
        <p className="intro-copy">Sabse pehle apne aap ko birthday wish karo 💗<br />Neeche type karo: <b>Happy Birthday to myself</b></p>
        <form onSubmit={submit} className="wish-form">
          <input value={val} onChange={e => { setVal(e.target.value); setErr(false); }} placeholder="Wish yourself here…" autoFocus aria-label="Wish yourself" />
          <button className="primary-btn" type="submit">Enter the surprise <Heart size={16} fill="currentColor" /></button>
        </form>
        <div className="intro-err">{err ? "Aise nahi 😄 — pehle khud ko wish karo: “Happy Birthday to myself”" : "\u00A0"}</div>
        <div className="intro-foot">made with a little extra love & a lot of thought</div>
      </motion.div>
    </motion.div>
  );
}
