
import { useEffect, useRef, useState } from "react";
import { pop } from "./Celebration";

const COLORS = [
  "#f7a6b8",
  "#f5c76e",
  "#b7a5e8",
  "#9ccfc4",
  "#ff8fa3",
  "#ffb38a"
];

type B = {
  id: number;
  x: number;
  c: string;
  rise: number;
  dur: number;
};

type P = {
  id: number;
  x: number;
  y: number;
  c: string;
};

type Flower = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotation: number;
  delay: number;
  size: number;
  flower: string;
};

export default function FloatingBalloons() {
  const [bs, setBs] = useState<B[]>([]);
  const [ps, setPs] = useState<P[]>([]);
  const [flowers, setFlowers] = useState<Flower[]>([]);

// music




// useEffect(() => {
//   const audio = new Audio("/music.mp3");
//   audio.loop = true;
//   audio.volume = 0.35;

//   const playMusic = () => {
//     audio.play().catch(() => {});
//   };

//   playMusic();

//   document.addEventListener("click", playMusic, { once: true });

//   return () => {
//     audio.pause();
//     document.removeEventListener("click", playMusic);
//   };
// }, []);




  const id = useRef(0);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const spawn = () => {
      setBs(cur =>
        cur.length >= 3
          ? cur
          : [
              ...cur,
              {
                id: ++id.current,
                x: 6 + Math.random() * 84,
                c: COLORS[Math.floor(Math.random() * COLORS.length)],
                rise: 35 + Math.random() * 35,
                dur: 5 + Math.random() * 3
              }
            ]
      );
    };

    const first = window.setTimeout(spawn, 2500);
    const iv = window.setInterval(spawn, 6500);

    return () => {
      clearTimeout(first);
      clearInterval(iv);
    };
  }, []);

  // Balloon pop sound
  const playPopSound = () => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }).webkitAudioContext;

      if (!AudioContextClass) return;

      const ctx = audioRef.current ?? new AudioContextClass();
      audioRef.current = ctx;

      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;

      // Deep pop
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(190, now);
      oscillator.frequency.exponentialRampToValueAtTime(40, now + 0.14);

      gain.gain.setValueAtTime(0.65, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.17);

      // Sharp popping noise
      const buffer = ctx.createBuffer(
        1,
        Math.floor(ctx.sampleRate * 0.1),
        ctx.sampleRate
      );

      const data = buffer.getChannelData(0);

      for (let i = 0; i < data.length; i++) {
        data[i] =
          (Math.random() * 2 - 1) *
          Math.pow(1 - i / data.length, 2);
      }

      const noise = ctx.createBufferSource();
      const noiseGain = ctx.createGain();

      noise.buffer = buffer;
      oscillator.frequency.setValueAtTime(250, now);
oscillator.frequency.exponentialRampToValueAtTime(35, now + 0.09);

      noise.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      noise.start(now);
    } catch {
      // Audio unavailable
    }
  };

  // Balloon burst
  const burst = (b: B, el: HTMLElement) => {
    const r = el.getBoundingClientRect();

    // Remove balloon
    setBs(cur => cur.filter(x => x.id !== b.id));

    // Sound
    playPopSound();

    try {
      pop();
    } catch {
      // Audio not ready
    }

    // Small colorful burst
    const pid = ++id.current;

    setPs(cur => [
      ...cur,
      {
        id: pid,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        c: b.c
      }
    ]);

    window.setTimeout(() => {
      setPs(cur => cur.filter(p => p.id !== pid));
    }, 800);

    // Flowers start from the exact balloon position
    const centerX = r.left + r.width / 2;
    const centerY = r.top + r.height / 2;

    const flowerTypes = ["🌸", "🌼", "🌺", "🌷", "💮"];

    const newFlowers: Flower[] = Array.from(
      { length: 20 },
      () => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 220;

        return {
          id: ++id.current,
          x: centerX,
          y: centerY,

          // Explosion direction
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 100,

          rotation: Math.random() * 360,
          delay: Math.random() * 0.3,
          size: 16 + Math.random() * 18,
          flower:
            flowerTypes[
              Math.floor(Math.random() * flowerTypes.length)
            ]
        };
      }
    );

    setFlowers(cur => [...cur, ...newFlowers]);

    const flowerIds = new Set(newFlowers.map(f => f.id));

    window.setTimeout(() => {
      setFlowers(cur => cur.filter(f => !flowerIds.has(f.id)));
    }, 4500);
  };

  return (
    <div className="fb-layer">
      {/* Floating balloons */}
      {bs.map(b => (
        <div
          key={b.id}
          className="fb"
          style={{
            left: `${b.x}%`,
            ["--rise" as string]: `-${b.rise}vh`,
            animationDuration: `${b.dur}s`
          }}
          onAnimationEnd={e => burst(b, e.currentTarget)}
          onClick={e => burst(b, e.currentTarget)}
        >
          <div
            className="fb-body"
            style={{
              background: `radial-gradient(circle at 32% 28%, #fff9, ${b.c} 45%)`
            }}
          />
          <div className="fb-string" />
        </div>
      ))}

      {/* Pop particles */}
      {ps.map(p => (
        <div
          key={p.id}
          className="fp"
          style={{
            left: p.x,
            top: p.y
          }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <i
              key={i}
              style={{
                ["--a" as string]: `${i * 30}deg`,
                background: p.c
              }}
            />
          ))}
        </div>
      ))}

      {/* Flowers exploding from balloons */}
      {flowers.map(f => (
        <div
          key={f.id}
          className="fb-flower"
          style={{
            left: f.x,
            top: f.y,
            fontSize: f.size,
            animationDelay: `${f.delay}s`,
            ["--dx" as string]: `${f.dx}px`,
            ["--dy" as string]: `${f.dy}px`,
            ["--rotation" as string]: `${f.rotation}deg`
          }}
        >
          {f.flower}
        </div>
      ))}
    </div>
  );
}
