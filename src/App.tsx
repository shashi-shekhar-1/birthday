
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Celebration, { SparkleTrail } from "./Celebration";
import Intro from "./Intro";
import CakeStage from "./CakeStage";
import FloatingBalloons from "./FloatingBalloons";
import PhotoCards from "./PhotoCards";
import {
  LockKeyhole,
  Heart,
  Sparkles,
  X
} from "lucide-react";

const notes = [
  {
    title: "A tiny reminder",
    text: "Hamesa aise hi notes bhejte rha kro,bina mange. "
  },
  {
    title: "Official notice 😂",
    text: "You are hereby ordered to stay happy, eat your dosa(Idhr badhiya wala nhi milega waise), 1-2 photo bhi click kr liya kro and stop overthinking at least for 5 minutes."
  },
  {
    title: "A wish for you",
    text: "May this year bring you unexpected happiness,  peaceful days and reasons to laugh ."
  },
  {
    title: "One more thing",
    text: "Htttttt,koi more thing nhi hai"
  }
];

function Confetti({ burst }: { burst: number }) {
  if (!burst) return null;

  return (
    <div className="confetti-layer" key={burst}>
      {Array.from({ length: 70 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 13) * 0.08}s`,
            background: [
              "#f7a6b8",
              "#f5c76e",
              "#b7a5e8",
              "#9ccfc4",
              "#fff"
            ][i % 5],
            transform: `rotate(${i * 31}deg)`
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState<"intro" | "cake" | "main">("intro");

  const [openNote, setOpenNote] = useState<number | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);

  const [burst, setBurst] = useState(0);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [party, setParty] = useState(0);

  // Birthday Roast Game states
  const [roastStep, setRoastStep] = useState(0);
  const [roastAnswer, setRoastAnswer] = useState<number | null>(null);
  const [roastFinished, setRoastFinished] = useState(false);

  const roastQuestions = [
    {
      emoji: "🍰",
      title: "THE CAKE TEST",
      question: "Agar tumhare saamne ek bada sa cake ho, toh kya karogi?",
      options: [
        "Sabke saath share karungi,sorry-karunga 🤣",
        "Pehle khud khaunga, baad mein dekhenge 😋",
        "Cake mera hai. Door raho! 😈"
      ],
      reactions: [
        "Ayee jhoothi,jhoot mt bolo 😂",
        "Expected! Cake ke maamle mein koi compromise 🤣",
        "Achha ,aur kuchhh,nhi nhi bolo tum "
      ]
    },
    {
      emoji: "😎",
      title: "THE ATTITUDE TEST",
      question: "Agar birthday gift pasand nahi aaya toh?",
      options: [
        "Smile karke thank you bolunga 😊",
        "Face expressions sab bata dega(muh latka hua jo rhega) 😂",
        "Gift bhi reject, gift dene wala bhi reject 😭"
      ],
      reactions: [
        "Oscar-winning acting skills!,Sb jhoot hai 🏆",
        "Tumhara face toh sach ka CCTV hai(pta tha ye baat mujhe waise) 😂",
        "Gift dene se pehle permission leni padegi! 💀"
      ]
    },
    {
      emoji: "👑",
      title: "THE DRAMA TEST",
      question: "Agar koi tumhe birthday wish karna bhool jaaye toh?",
      options: [
        "Koi baat nahi, maaf kar dungi ",
        "Status laga kar yaad dilaungi 😏",
        "Ab us insaan ka naam bhi nahi sunna! 😤"
      ],
      reactions: [
        "Mujhe to doubt hi lg rha hai,kb kaha bdla liya jayega uska koi gurantee nhi hai 🥹",
        "7 crore 👑",
        "Achha, mtlb Bs name bolna khud se, sun na nhi hai"
      ]
    }
  ];

  const celebrate = () => {
    setBurst(v => v + 1);
  };

  const nextRoast = () => {
    if (roastStep < roastQuestions.length - 1) {
      setRoastStep(prev => prev + 1);
      setRoastAnswer(null);
    } else {
      setRoastFinished(true);
      celebrate();
    }
  };

  const restartRoast = () => {
    setRoastStep(0);
    setRoastAnswer(null);
    setRoastFinished(false);
  };

  const unlockMessage = () => {
    if (password.trim() === "17sep2025") {
      setUnlocked(true);
      setError("");
      setPasswordOpen(false);
      setPassword("");
      celebrate();
    } else {
      setError("Hmm… that's not the secret password. Try once more. 💌");
    }
  };


  const lockMessage = () => {
  setUnlocked(false);
  setPassword("");
  setError("");
  setPasswordOpen(false);
};



  useEffect(() => {
  if (stage !== "main") return;

  const audio = new Audio("/music.mp3");
  audio.loop = true;
  audio.volume = 0.35;

  audio.play().catch(() => {});

  return () => {
    audio.pause();
    audio.currentTime = 0;
  };
}, [stage]);

  useEffect(() => {
    if (stage !== "main") return;

    const els = document.querySelectorAll<HTMLElement>(
      ".section-heading, .welcome-strip, .letter-section, .roast-game-section, .final-secret, .note-card, footer"
    );

    els.forEach((el, i) => {
      el.classList.add("rv");
      el.style.setProperty("--d", `${(i % 4) * 0.09}s`);
    });

    const io = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );

    els.forEach(el => io.observe(el));

    return () => io.disconnect();
  }, [stage]);

  return (
    <main>
      <Confetti burst={burst} />

      <Celebration burst={party} />
      <SparkleTrail />

      

      <FloatingBalloons />

      <AnimatePresence>
        {stage === "intro" && (
          <Intro
            key="intro"
            onEnter={() => {
              setStage("cake");
              celebrate();
            }}
          />
        )}

        {stage === "cake" && (
          <CakeStage
            key="cake"
            onCut={() => {
              setParty(v => v + 1);
              celebrate();
            }}
            onDone={() => {
              setStage("main");
              window.scrollTo(0, 0);
            }}
          />
        )}
      </AnimatePresence>

      {stage === "main" && (
        <>
          {/* HEADER */}

          <header className="topbar">
            <div className="brand">
              <span className="brand-icon">✿</span>
              a little magic
            </div>

            <span className="topbar-tag">
              A DAY JUST FOR YOU
            </span>
          </header>

          {/* HERO SECTION */}

          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span />
                TODAY IS ALL ABOUT YOU
                <span />
              </div>

              <h1>
                Happy Birthday,
                <br />
                <em>Sonal!</em>
              </h1>

              <p className="hero-text">
                Many many Happy returns of the day Sonal! 
                Be Smile always and stay happy.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() =>
                    document
                      .getElementById("birthday-magic")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Let's celebrate <Sparkles size={16} />
                </button>

                <span className="tiny-note">
                  Warning: excessive sweetness ahead. ♡
                </span>
              </div>
            </div>

            <div className="hero-art">
              <div className="sun-disc" />
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />

              <span className="hero-star star-a">🎉</span>
              <span className="hero-star star-b">✧</span>
              <span className="hero-star star-c">💐</span>

              <div className="hero-photo-frame">
                <div className="hero-photo-inner">
                  <img
                    src="/birthday-photo.jpg"
                    alt="Birthday Memory"
                    className="hero-photo"
                  />
                </div>

                <div className="photo-heart">♡</div>

                <div className="photo-caption">
                  A little moment, a lovely memory ✨
                </div>
              </div>
            </div>
          </section>

          {/* WELCOME STRIP */}

          <section className="welcome-strip">
            <span className="strip-icon">♡</span>

            <p>
              Some people make life brighter just by being
              in it. <strong>You're one of those people.</strong>
            </p>

            <span className="strip-icon">♡</span>
          </section>

          {/* LITTLE NOTES */}

          <section className="section" id="birthday-magic">
            <div className="section-heading">
              <span className="eyebrow">
                LITTLE MOMENTS, BIG SMILES
              </span>

              <h2>
                A few surprises
                <br />
                <em>just for you</em>
              </h2>

              <p>
                Open whichever catches your eye. No rules, just fun.
              </p>
            </div>

            <div className="notes-grid">
              {notes.map((note, i) => (
                <motion.button
                  whileHover={{
                    y: -7,
                    rotate: i % 2 ? 1.2 : -1.2
                  }}
                  className={`note-card note-${i + 1}`}
                  key={note.title}
                  onClick={() => setOpenNote(i)}
                >
                  <span className="note-number">
                    0{i + 1}
                  </span>

                  <span className="note-icon">
                    {["💌", "😂", "🌷", "💫"][i]}
                  </span>

                  <strong>{note.title}</strong>

                  <small>tap to open</small>

                  <span className="note-corner">✦</span>
                </motion.button>
              ))}
            </div>
          </section>

          {/* PHOTO CARDS */}

          <PhotoCards />

          {/* LETTER SECTION */}

          <section className="letter-section">
            <div className="letter-decoration">❧</div>

            <div className="letter-content">
              <span className="eyebrow">
                A NOTE FROM THE HEART
              </span>

              <h2>
                Words that deserve
                <br />
                <em>their own moment.</em>
              </h2>

              <p>
                Some things are better said slowly,
                with a little space around them.
              </p>

              <button
                className="outline-btn"
                onClick={() => setLetterOpen(true)}
              >
                Read your letter <Heart size={15} />
              </button>
            </div>

            <div className="letter-stamp">
              WITH
              <br />
              CARE <Heart size={20} fill="currentColor" />
            </div>
          </section>

          {/* BIRTHDAY ROAST GAME */}

          <section className="roast-game-section">
            <div className="roast-game-stars">
              ✦ ✧ ✦
            </div>

            <span className="eyebrow">
              A VERY IMPORTANT BIRTHDAY TEST
            </span>

            <h2>
              The Birthday
              <br />
              <em>Play Game 😂</em>
            </h2>

            <p className="roast-intro">
              Let's see how innocent you really are...
              <br />
              Warning: Your answers may expose you!(Hehe) 🤭
            </p>

            {!roastFinished ? (
              <motion.div
                className="roast-game-card"
                key={roastStep}
                initial={{
                  opacity: 0,
                  y: 35,
                  scale: 0.94
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="roast-progress">
                  <span>
                    CHALLENGE {roastStep + 1} / 3
                  </span>

                  <div className="roast-progress-track">
                    <motion.div
                      className="roast-progress-fill"
                      animate={{
                        width: `${((roastStep + 1) / 3) * 100}%`
                      }}
                    />
                  </div>
                </div>

                <div className="roast-question-emoji">
                  {roastQuestions[roastStep].emoji}
                </div>

                <span className="roast-category">
                  {roastQuestions[roastStep].title}
                </span>

                <h3>
                  {roastQuestions[roastStep].question}
                </h3>

                <div className="roast-options">
                  {roastQuestions[roastStep].options.map(
                    (option, index) => (
                      <motion.button
                        key={index}
                        whileHover={{
                          scale: 1.025,
                          x: 4
                        }}
                        whileTap={{ scale: 0.97 }}
                        className={`roast-option ${
                          roastAnswer === index
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          setRoastAnswer(index)
                        }
                      >
                        <span className="roast-option-number">
                          0{index + 1}
                        </span>

                        {option}

                        <span className="roast-option-check">
                          {roastAnswer === index ? "✓" : ""}
                        </span>
                      </motion.button>
                    )
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {roastAnswer !== null && (
                    <motion.div
                      className="roast-reaction"
                      key={`${roastStep}-${roastAnswer}`}
                      initial={{
                        opacity: 0,
                        scale: 0.7,
                        y: 15
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.8
                      }}
                    >
                      <span>OUR REACTION 😂</span>

                      <p>
                        {roastQuestions[roastStep].reactions[
                          roastAnswer
                        ]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  className="roast-next-btn"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  disabled={roastAnswer === null}
                  onClick={nextRoast}
                >
                  {roastStep === 2
                    ? "REVEAL MY RESULT 🎁"
                    : "NEXT CHALLENGE →"}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                className="roast-result-card"
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  rotate: -5
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 12
                }}
              >
                <motion.div
                  className="result-crown"
                  animate={{
                    y: [0, -12, 0],
                    rotate: [-5, 5, -5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  👑
                </motion.div>

                <span className="result-small-title">
                  OFFICIAL BIRTHDAY VERDICT
                </span>

                <h3>
                  CERTIFIED
                  <br />
                  <em>DRAMA QUEEN!</em>
                </h3>

                <div className="result-stamp">
                  100% UNPREDICTABLE
                </div>

                <p>
                  Congratulations! 🎉
                  <br />
                  Tum officially certified ho:
                  <br />
                  <strong>
                    Thodi cute, thodi crazy, aur full-time
                    nautanki! 😂
                  </strong>
                </p>

                <div className="result-divider">
                  ✦ ✧ ✦
                </div>

                <p className="result-special-message">
                  But jokes apart...
                  <br />
                  Never stop being the wonderfully crazy
                  person you are.
                  <br />
                  The world is a little more fun because
                  of you. 💗
                </p>

                <div className="result-signature">
                  Made with a little love & lots of teasing ✨
                </div>

                <button
                  className="roast-replay-btn"
                  onClick={restartRoast}
                >
                  PLAY AGAIN ↻
                </button>
              </motion.div>
            )}

            <div className="roast-footer">
              NO ANSWERS WILL BE USED AGAINST YOU... MAYBE 😂
            </div>
          </section>

          {/* FINAL SECRET */}

          <section className="final-secret">
            <div className="secret-lock">
              <LockKeyhole size={22} />
            </div>

            <span className="eyebrow">
              ONE LAST LITTLE THING
            </span>

            <h2>
              Something a little more
              <br />
              <em>personal.</em>
            </h2>

            <p>
              This one's tucked away just for you.
              A tiny secret note, waiting at the end.
            </p>

            <button
              className="secret-btn"
              onClick={() => {
                setPasswordOpen(true);
                setError("");
              }}
            >
              <LockKeyhole size={16} />
              For your eyes only
              <span>→</span>
            </button>

            <small className="secret-hint">
              a little password stands between you and this note ♡
            </small>

            {unlocked && (
              <motion.div
                className="unlocked-note"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="unlocked-top">
                  <span>✉ A PRIVATE NOTE</span>
                  <Heart size={17} fill="currentColor" />
                </div>

                <h3>Oyee Pagliii,</h3>

                <p>
                  Tum bahut special ho mere liye ,smjhi n,aaj tk hm itna chis share nhi kiye hain kisi se,Meri paglii ho tum,I will note interfare in your life ,beleve me,but ignore mt krna kbhi mujhe,
                   
                </p>

                 <p>
                  Hmlog kitna lade hain aapas me phir bhi hmari dosti itni strong hai ki hmari dosti me koi bhi cheez kamzor nhi kr skti,itna ladte hain,fir bhi ek ho jate hain,
                 </p>

                <p>
                 Tum bahut important ho mere liye,hamesa mere sath hi rhna please,agar mujhe granted li tu to dekh lena hm bta rhe hain tumko,
                 pta hai mere liye tumhi ek insan ho jo roye ho ,
                 main to akele me bahut baar roya hun,aal jaal soch kr yaha aane se pahle, but kisi ke samne roye hain to wo tum ho,
                </p>

                <p>
                  Enjoy kro life aur kya,Bina mtlb ke rote mt rhna koi bhi baat ko le kr,Koi bhi baat pe utna mt socha kro,
                  Tum Bahut achhe ho
                </p>

                <div className="signoff">
                 Dill se Happy Birthday Pagliiii
                 
                 <br/>
                 <strong>Thankyou For Comming In my life🥺☹️</strong> <br/> <br/>
                  <strong>Your Best friend, Shekhar</strong> ♡
                  <p>Khi kbhi attraction ho jata hai tumse ,Sorry for that, </p>
                  <br/>
                  <p>Ab hto yaha se,lock kr do isse,chl httt pagliiiii</p>
                </div>
              </motion.div>
            )}

{unlocked && (
  <motion.button
    className="secret-btn"
    onClick={lockMessage}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    style={{ marginTop: "20px" }}
  >
    <LockKeyhole size={16} />
    Lock this message again
    <span>🔒</span>
  </motion.button>
)}

          </section>


{/* BIRTHDAY MEMORIES SECTION */}
<section className="birthday-memories-section">
  <div className="message-her-icon">📸</div>

  <span className="eyebrow">
    Ye Lo Birtday ka photos aur memories
  </span>

  <h3>
    The Birthday Isn't Over Yet...
    <br />
    <em>More memories await! </em>
  </h3>

  <p>
    The celebrations may be over, but the memories
    are here to stay. 🥹
  </p>

  <motion.a
    href="https://drive.google.com/drive/folders/1r_uW7Soxc0S5qzfRORqgm_xnFvTn88j3"
    target="_blank"
    rel="noopener noreferrer"
    className="birthday-memories-btn"
    whileHover={{ scale: 1.06, y: -4 }}
    whileTap={{ scale: 0.96 }}
  >
    Open Birthday Memories 📷
  </motion.a>

  <small>
    A collection of moments, smiles and memories. 😊
  </small>
</section>





{/* Feedback Form Section
<section className="message-her-section">
  <div className="message-her-icon">😊</div>

  <span className="eyebrow">NOW IT'S YOUR TURN</span>

  <h3>
    Okay, enough about you...
    <br />
    <em>Now tell me something! 🤭</em>
  </h3>

  <p>
    Now thats all from my side!!
    Now I want to hear what's going on in your mind.
  </p>

  <motion.a
    href="https://docs.google.com/forms/d/e/1FAIpQLSd4LI0cY1KJdEd9xDssu4-di2BG0L3rSuwLTTAWhHOqpGy3qQ/viewform?usp=publish-editor"
    target="_blank"
    rel="noopener noreferrer"
    className="message-her-btn"
    whileHover={{ scale: 1.06, y: -4 }}
    whileTap={{ scale: 0.96 }}
  >
    Kuchh reply ke liye yhi pe click kijiye
  </motion.a>

  <small>
    Don't worry, no right or wrong answers. Just be yourself. 
  </small>
</section> */}







          {/* FOOTER */}

          <footer>
            <span>✿ made with care</span>
            <span>for Sonal, on her special day ♡</span>
          
          </footer>

          {/* ALL MODALS */}

          <AnimatePresence>
            {openNote !== null && (
              <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpenNote(null)}
              >
                <motion.div
                  className="modal-card"
                  initial={{ scale: 0.88, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9 }}
                  onClick={e => e.stopPropagation()}
                >
                  <button
                    className="close-btn"
                    onClick={() => setOpenNote(null)}
                  >
                    <X size={18} />
                  </button>

                  <div className="modal-emoji">
                    {["💌", "😂", "🌷", "💫"][openNote]}
                  </div>

                  <span className="eyebrow">
                    A LITTLE NOTE FOR YOU
                  </span>

                  <h3>{notes[openNote].title}</h3>

                  <p>{notes[openNote].text}</p>

                  <button
                    className="primary-btn"
                    onClick={() => setOpenNote(null)}
                  >
                    Aww, okay ♡
                  </button>
                </motion.div>
              </motion.div>
            )}

            {letterOpen && (
              <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLetterOpen(false)}
              >
                <motion.div
                  className="modal-card letter-modal"
                  initial={{ scale: 0.88, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9 }}
                  onClick={e => e.stopPropagation()}
                >
                  <button
                    className="close-btn"
                    onClick={() => setLetterOpen(false)}
                  >
                    <X size={18} />
                  </button>

                  <div className="modal-emoji">🌸</div>

                  <span className="eyebrow">
                    A LETTER FOR YOU
                  </span>

                  <h3>Dear Sonal,</h3>

                  <p>
                    Be happy, be smiley, be crazy and be yourself. You are one of the most wonderful person I have ever met. I am so lucky to have a friend like you. You are always there for me and I am always there for you. I hope you have a wonderful birthday and a great year ahead.
                  </p>

                  <p>
                    enjoy your day to the fullest and make the most of it. You deserve all the happiness in the world. I hope this year brings you everything you have been wishing for and more. May all your dreams come true and may you achieve all your goals.
                  </p>

                  <p>
                    Also, birthday rule: today you are not
                    allowed to say “I'm getting old.”
                    You're just becoming a limited edition. 😂🤣😂
                  </p>

                  <p className="signoff">
                    Wishing you the happiest year ahead ,Sonal. 🎉
                  </p>
                </motion.div>
              </motion.div>
            )}

            {passwordOpen && (
              <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPasswordOpen(false)}
              >
                <motion.div
                  className="modal-card password-modal"
                  initial={{ scale: 0.88, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9 }}
                  onClick={e => e.stopPropagation()}
                >
                  <button
                    className="close-btn"
                    onClick={() => setPasswordOpen(false)}
                  >
                    <X size={18} />
                  </button>

                  <div className="modal-emoji">🔐</div>

                  <span className="eyebrow">
                    A LITTLE SECRET
                  </span>

                  <h3>Just between us.</h3>

                  <p>
                    Enter the secret password to open your
                    personal message.
                  </p>

                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      unlockMessage();
                    }}
                  >
                    <input
                      autoFocus
                      type="password"
                      value={password}
                      onChange={e =>
                        setPassword(e.target.value)
                      }
                      placeholder="Enter password"
                    />

                    <button
                      className="primary-btn"
                      type="submit"
                    >
                      Unlock my message
                      <LockKeyhole size={15} />
                    </button>
                  </form>

                  {error && (
                    <div className="error-text">{error}</div>
                  )}

                  <small className="password-foot">
                    it's a name you know ♡
                  </small>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </main>




  );



}
