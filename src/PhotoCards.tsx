
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Card = {
  id: number;
  emoji: string;
  bg: string;
  cap: string;
  back: string;
};

const start: Card[] = [
  {
    id: 1,
    emoji: "🌸",
    bg: "linear-gradient(135deg,#ffd6e0,#ffb3c6)",
    cap: "Smile queen",
    back: "Tumhari smile hi sabse badi gift hai 💗",
  },
  {
    id: 2,
    emoji: "🎂",
    bg: "linear-gradient(135deg,#fff0c9,#ffd6a5)",
    cap: "Cake time",
    back: "Aaj jitna chaho utna cake khao 😋",
  },
  {
    id: 3,
    emoji: "✨",
    bg: "linear-gradient(135deg,#e3d9ff,#c3b1f5)",
    cap: "Sparkle",
    back: "Tum jahan jaati ho, wahan chamak aa jaati hai ✨",
  },
  {
    id: 4,
    emoji: "🦋",
    bg: "linear-gradient(135deg,#d5f3ea,#9ccfc4)",
    cap: "Free spirit",
    back: "Always be this wonderfully you 🦋",
  },
];

const birthdayPhotos = [
  "/1.jpeg",
  "/2.jpeg",
  "/3.jpeg",
  "/4.jpeg",
];

const frameDetails = [
  { id: 1, label: "A little sunshine", emoji: "🌸" },
  { id: 2, label: "Beautiful moments", emoji: "✨" },
  { id: 3, label: "Forever special", emoji: "🦋" },
];

export default function PhotoCards() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [photoOrder, setPhotoOrder] = useState([0, 1, 2]);

  // Automatically interchange 4 photos between 3 frames
  useEffect(() => {
    const interval = setInterval(() => {
      setPhotoOrder((prev) =>
        prev.map((photoIndex) => (photoIndex + 1) % 4)
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section photo-section" id="photo-cards">

      {/* ORIGINAL FOUR MESSAGE CARDS */}
      <div className="section-heading">
        <span className="eyebrow">MEMORY CARDS</span>
        <h2>
          Photos that <em>feel like magic</em>
        </h2>
        <p>Card pe tap karo to palat jayega. Apni photos bhi add kar sakti ho!</p>
      </div>

      <div className="pc-grid">
        {start.map((c, i) => (
          <motion.div
            key={c.id}
            className="pc-wrap"
            style={{
              ["--rot" as string]: `${
                (i % 2 ? 1 : -1) * (2 + (i % 3) * 1.5)
              }deg`,
              ["--fd" as string]: `${i * 0.6}s`,
            }}
            initial={{ opacity: 0, y: 70, rotate: -12, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 12,
              delay: (i % 4) * 0.12,
            }}
          >
            <div
              className={`pc ${flipped[c.id] ? "flip" : ""}`}
              onClick={() =>
                setFlipped((f) => ({
                  ...f,
                  [c.id]: !f[c.id],
                }))
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => ({
                    ...f,
                    [c.id]: !f[c.id],
                  }));
                }
              }}
            >
              <div className="pc-face pc-front">
                <span className="pc-tape" />

                <div className="pc-photo" style={{ background: c.bg }}>
                  <span className="pc-emoji">{c.emoji}</span>
                  <span className="pc-shine" />
                </div>

                <div className="pc-cap">{c.cap}</div>
              </div>

              <div className="pc-face pc-back">
                <span className="pc-heart">♡</span>
                <p>{c.back}</p>
                <small>tap to flip back</small>
              </div>
            </div>
          </motion.div>
        ))}
      </div>




      {/* ADDITIONAL THREE ANIMATED PHOTO FRAMES */}
      {/* <div className="birthday-frames-section">

        <div className="section-heading">
          <span className="eyebrow">THE BIRTHDAY GIRL ✨</span>
          <h2>
            A little more <em>of you</em>
          </h2>
          <p>Because today, the spotlight belongs to you 💗</p>
        </div>

        <div className="birthday-frames-grid">
          {frameDetails.map((frame, i) => (
            <motion.div
              key={frame.id}
              className={`birthday-frame frame-${i + 1}`}
              initial={{
                opacity: 0,
                y: 80,
                rotate: i === 1 ? 8 : -8,
                scale: 0.8,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: i === 1 ? 3 : i === 0 ? -4 : 4,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 65,
                damping: 12,
                delay: i * 0.2,
              }}
              animate={{
                y: [0, -9, 0],
                rotate: [
                  i === 1 ? 3 : i === 0 ? -4 : 4,
                  i === 1 ? 5 : i === 0 ? -2 : 6,
                  i === 1 ? 3 : i === 0 ? -4 : 4,
                ],
              }}
            >
              <div className="birthday-frame-inner">

                <span className="birthday-frame-tape" />

                <div className="birthday-frame-photo">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={photoOrder[i]}
                      src={birthdayPhotos[photoOrder[i]]}
                      alt={`Birthday girl photo ${photoOrder[i] + 1}`}
                      initial={{
                        opacity: 0,
                        scale: 1.15,
                        rotate: -5,
                        filter: "blur(8px)",
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.85,
                        rotate: 5,
                        filter: "blur(8px)",
                      }}
                      transition={{ duration: 0.8 }}
                    />
                  </AnimatePresence>
                </div>

                <div className="birthday-frame-caption">
                  <span>{frame.emoji}</span>
                  <p>{frame.label}</p>
                </div>

                <div className="birthday-frame-sparkle">✦</div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="birthday-frames-note">
          Four pictures, endless little memories ♡
        </p>

      </div> */}





{/* ADDITIONAL THREE ANIMATED PHOTO FRAMES */}

<div className="birthday-frames-section">
  <div className="section-heading">
    <span className="eyebrow">THE BIRTHDAY GIRL ✨</span>
    <h2>
      A little more <em>of you</em>
    </h2>
    <p>Because today, the spotlight belongs to you 💗</p>
  </div>

  <div className="birthday-frames-grid">
    {frameDetails.map((frame, i) => (
      <motion.div
        key={frame.id}
        className={`birthday-frame frame-${i + 1}`}
        initial={{ opacity: 0, y: 80, scale: 0.7 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          type: "spring",
          stiffness: 60,
          damping: 12,
          delay: i * 0.2,
        }}
        animate={{
          y: [0, -12, 0],
          rotate: [
            i === 0 ? -7 : i === 1 ? 2 : 7,
            i === 0 ? -3 : i === 1 ? -2 : 3,
            i === 0 ? -7 : i === 1 ? 2 : 7,
          ],
        }}
      >
        <div className="birthday-frame-inner">
          <div className="birthday-frame-glow" />

          <span className="birthday-frame-tape" />

          <div className="birthday-frame-photo">
            <AnimatePresence mode="wait">
              <motion.img
                key={photoOrder[i]}
                src={birthdayPhotos[photoOrder[i]]}
                alt={`Birthday girl photo ${photoOrder[i] + 1}`}
                initial={{
                  opacity: 0,
                  scale: 1.25,
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  scale: 0.85,
                  filter: "blur(8px)",
                }}
                transition={{ duration: 0.9 }}
              />
            </AnimatePresence>
          </div>

          <div className="birthday-frame-caption">
            <span>{frame.emoji}</span>
            <p>{frame.label}</p>
          </div>

          <span className="birthday-frame-star star-one">✦</span>
          <span className="birthday-frame-star star-two">✧</span>
        </div>
      </motion.div>
    ))}
  </div>

  <p className="birthday-frames-note">
    Four pictures, endless little memories ♡
  </p>
</div>




    </section>
  );
}
