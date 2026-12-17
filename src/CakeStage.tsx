
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { unlockAudio } from "./Celebration";

type Phase = "lit" | "out" | "cutting" | "cut" | "serving" | "served";

const noise = (
  dur: number,
  type: BiquadFilterType,
  f0: number,
  f1: number,
  vol: number,
  delay = 0
) => {
  const c = unlockAudio();
  const n = Math.floor(c.sampleRate * dur);
  const b = c.createBuffer(1, n, c.sampleRate);
  const d = b.getChannelData(0);

  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;

  const s = c.createBufferSource();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  const t = c.currentTime + delay;

  s.buffer = b;
  f.type = type;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + dur);

  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  s.connect(f);
  f.connect(g);
  g.connect(c.destination);
  s.start(t);
};

const thunk = (delay: number) => {
  const c = unlockAudio();
  const o = c.createOscillator();
  const g = c.createGain();
  const t = c.currentTime + delay;

  o.frequency.setValueAtTime(160, t);
  o.frequency.exponentialRampToValueAtTime(50, t + 0.2);

  g.gain.setValueAtTime(0.35, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + 0.3);
};

const CANDLES = [85, 120, 155, 190, 245];

function CakeArt({ out }: { out: boolean }) {
  return (
    <div className="cs-art">
      <div className="cs-plate" />

      <div className="cs-layer cs-b">
        <i>✿</i><i>✿</i><i>✿</i><i>✿</i>
      </div>

      <div className="cs-layer cs-t">
        <i>♡</i><i>♡</i><i>♡</i><i>♡</i>
      </div>

      <div className="cs-frost" />
      <div className="cs-name">Sonal</div>

      {CANDLES.map((l, i) => (
        <div className="cs-candle" key={i} style={{ left: l }}>
          <div
            className={`cs-flame ${out ? "out" : ""}`}
            style={{ animationDelay: `${i * 0.17}s` }}
          />

          {out && (
            <div className="cs-smoke">
              <span /><span /><span />
            </div>
          )}

          <div className="cs-wick" />
        </div>
      ))}
    </div>
  );
}

const confettiItems = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 12) * 0.12}s`,
  color: ["#ff8da8", "#ffd166", "#b99aff", "#fff", "#ffb36b"][i % 5],
}));

export default function CakeStage({
  onCut,
  onDone,
}: {
  onCut: () => void;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("lit");
  const [canCut, setCanCut] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => timers.current.forEach(clearTimeout),
    []
  );

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const blow = () => {
    if (phase !== "lit") return;

    noise(0.9, "lowpass", 1400, 300, 0.35);
    setPhase("out");

    later(() => setCanCut(true), 1700);
  };

  const cut = () => {
    if (phase !== "out" || !canCut) return;

    unlockAudio();
    setPhase("cutting");

    noise(0.7, "bandpass", 600, 3000, 0.25, 0.15);
    noise(1.5, "highpass", 2500, 5500, 0.12, 1);
    thunk(2.55);

    later(() => {
      setPhase("cut");
      onCut();
    }, 2700);
  };

  const serve = () => {
    if (phase !== "cut") return;

    unlockAudio();




    // Play recorded birthday voice
const birthdayVoice = new Audio("/audio/birthday.mp3");
birthdayVoice.volume = 1;
birthdayVoice.play().catch((err) => {
  console.log("Voice playback failed:", err);
});

    // Magical serving sound
    noise(0.65, "highpass", 1200, 4500, 0.18);
    thunk(0.45);

    setPhase("serving");

    later(() => {
      setPhase("served");
    }, 1500);

    // Return to the previous birthday screen
    later(onDone, 8500);
  };

  const heading = {
    lit: ["Make a wish…", "now its time to celebrate your birthdays ✨"],
    out: ["Wish ho gayi! 🌟", "Ab cake bhi cut kr lo,isme padhna kya hai 😄"],
    cutting: ["Slice, slice… 🔪", "Careful! This cake is too precious!"],
    cut: ["One slice for you! 🍰", "Ab isse serve bhi toh karna hai!"],
    serving: ["Coming right up! 💗", "Special birthday serving, just for you!"],
    served: ["SURPRISEEE! 🎉", "A little sweetness, specially served with love!"],
  }[phase];

  const open = phase === "cut" || phase === "serving" || phase === "served";

  return (
    <motion.div
      className={`cake-stage ${phase === "served" ? "party-mode" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="aurora a1" />
      <div className="aurora a2" />

      <div className="cs-copy">
        <span className="eyebrow">THE BIRTHDAY MOMENT</span>
        <h2>{heading[0]}</h2>
        <p>{heading[1]}</p>
      </div>

      <div className={`cs-wrap ${open ? "open" : ""}`}>
        <div
          className="cs-glow"
          style={{ opacity: phase === "lit" ? 1 : 0 }}
        />

        <div className="cs-inside" />

        <div className="cs-half left">
          <CakeArt out={phase !== "lit"} />
        </div>

        <div className="cs-half right">
          <CakeArt out={phase !== "lit"} />
        </div>

        {(phase === "cutting" || open) && (
          <div className="cs-crack" />
        )}

        {phase === "cutting" && (
          <div className="cs-knife">
            <svg viewBox="0 0 54 190" width="54" height="190">
              <defs>
                <linearGradient id="bl" x1="0" x2="1">
                  <stop offset="0" stopColor="#c9d1d9" />
                  <stop offset=".5" stopColor="#fff" />
                  <stop offset="1" stopColor="#9aa5b1" />
                </linearGradient>

                <linearGradient id="hd" x1="0" x2="1">
                  <stop offset="0" stopColor="#7a4a3a" />
                  <stop offset="1" stopColor="#4a2a22" />
                </linearGradient>
              </defs>

              <rect x="15" y="0" width="24" height="62" rx="10" fill="url(#hd)" />
              <circle cx="27" cy="16" r="2.4" fill="#e6c27a" />
              <circle cx="27" cy="30" r="2.4" fill="#e6c27a" />
              <circle cx="27" cy="44" r="2.4" fill="#e6c27a" />
              <rect x="11" y="60" width="32" height="8" rx="3" fill="#d9b66a" />
              <path
                d="M13 68 H41 V150 Q41 176 27 190 Q13 176 13 150 Z"
                fill="url(#bl)"
                stroke="#8b95a1"
                strokeWidth=".8"
              />
              <path d="M19 74 V150" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
            </svg>
          </div>
        )}

        {/* Cake slice flies out after cutting */}
        <AnimatePresence>
          {(phase === "cut" || phase === "serving" || phase === "served") && (
            <motion.div
              className="cs-floating-slice"
              initial={{ x: 0, y: 0, rotate: 0, scale: 0 }}
              animate={{
                x: phase === "cut" ? 105 : 145,
                y: phase === "cut" ? -45 : 95,
                rotate: phase === "cut" ? 25 : 0,
                scale: 1,
              }}
              transition={{ type: "spring", stiffness: 90, damping: 12 }}
            >
              🍰
            </motion.div>
          )}
        </AnimatePresence>

        {/* Serving plate */}
        <AnimatePresence>
          {(phase === "serving" || phase === "served") && (
            <motion.div
              className="cs-serving-plate"
              initial={{ opacity: 0, y: 100, scale: 0.4 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 13 }}
            >
              <div className="cs-real-slice">🍰</div>
              <div className="cs-fork">🍴</div>
            </motion.div>
          )}
        </AnimatePresence>

        {open && (
          <div className="cs-sparks">
            {Array.from({ length: 14 }, (_, i) => (
              <i
                key={i}
                style={{
                  ["--a" as string]: `${i * 26}deg`,
                  animationDelay: `${i * 0.03}s`,
                }}
              >
                ✦
              </i>
            ))}
          </div>
        )}
      </div>

      {/* Confetti celebration */}
      {(phase === "served" || phase === "serving") && (
        <div className="cs-confetti">
          {confettiItems.map((item) => (
            <i
              key={item.id}
              style={{
                left: item.left,
                animationDelay: item.delay,
                background: item.color,
              }}
            />
          ))}
        </div>
      )}

      <div className="cs-actions">
        {phase === "lit" && (
          <button className="primary-btn big" onClick={blow}>
            Blow the candles 🌬️
          </button>
        )}

        {phase === "out" && (
          <button
            className="primary-btn big"
            disabled={!canCut}
            onClick={cut}
            style={{ opacity: canCut ? 1 : 0.5 }}
          >
            Cut the cake 🔪
          </button>
        )}

        {phase === "cut" && (
          <motion.button
            className="primary-btn big serve-btn"
            onClick={serve}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Lo kha lo phle tumhi
          </motion.button>
        )}

        {phase === "serving" && (
          <motion.div
            className="cs-serving-text"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Preparing your special slice... 🍰
          </motion.div>
        )}

        {phase === "served" && (
          <motion.div
            className="cs-slice-msg"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 150 }}
          >

            <strong>Happy Birthday, Sonal</strong>
            <small>Jaldi Jaldi khao Cake,aage chalte hain</small>
            <span>🎉 🥳 🎀</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
