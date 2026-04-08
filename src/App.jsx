import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Lock,
  Search,
  Sparkles,
  CakeSlice,
  Mail,
  Star,
  Smile,
  Laugh,
  Shuffle,
  SkipBack,
  Pause,
  Play,
  SkipForward,
  Repeat,
  ChevronDown,
} from "lucide-react";

const PASSWORD = "mendak";

const photos = [
  {
    id: 1,
    src: "/1.jpeg",
    favorite: false,
  },
  {
    id: 2,
    src: "/2.jpeg",
    favorite: false,
  },
  {
    id: 3,
    src: "/3.jpeg",
    favorite: false,
  },
  {
    id: 4,
    src: "/fav.jpeg",
    favorite: true,
  },
  {
    id: 5,
    src: "/4.jpeg",
    favorite: false,
  },
  {
    id: 6,
    src: "/5.jpeg",
    favorite: false,
  },
  {
    id: 7,
    src: "/6.jpeg",
    favorite: false,
  },
  {
    id: 8,
    src: "/7.jpeg",
    favorite: false,
  },
  {
    id: 9,
    src: "/8.jpeg",
    favorite: false,
  },
  {
    id: 10,
    src: "/9.jpeg",
    favorite: false,
  },
  {
    id: 11,
    src: "/10.jpeg",
    favorite: false,
  },
  {
    id: 12,
    src: "/11.jpeg",
    favorite: false,
  },
  {
    id: 13,
    src: "/12.jpeg",
    favorite: false,
  },
];

const frogComments = [
  "Budhu 😏",
  "Thumse naa ho payega beti",
  "Ichadhari mendak 🐸",
  "Abe mendak kahinki budhi tho hai nahi thumhare paas 😴",
  "Shakthiyan hi nahi hai phir kaisa galat isthemaal",
];

const typingMessage =
  "Yeh meri favourite photos mein se ek hai tumhari… kyunki jab bhi main isse dekhta hoon na, bas ek hi gaana dimaag mein bajne lagta hai. ❤️ Tum woh haseen shaks ho meri zindagi mein… jiske saath ho toh lagta hai koi bhi mushkil saamna kar sakta hoon. Aur jab tume meri zaroorath pade… toh bas tume sunne ke liye main sab kuch chhod ke daud aau.";

function Typewriter({ text, speed = 28, start = false }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!start) return;

    let i = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, start]);

  return (
    <p className="text-sm leading-7 text-slate-200 sm:text-base">
      {displayed}
      <span className="animate-pulse">|</span>
    </p>
  );
}

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white-300/30"
          initial={{
            y: 500,
            x: `${(i * 9) % 100}%`,
            scale: 0.5 + (i % 4) * 0.2,
            opacity: 0,
          }}
          animate={{
            y: -120,
            opacity: [0, 0.8, 0],
            x: [
              `${(i * 9) % 100}%`,
              `${((i * 9) % 100) + (i % 2 === 0 ? 5 : -5)}%`,
            ],
            rotate: [0, 12, -12, 0],
          }}
          transition={{
            duration: 8 + (i % 5),
            repeat: Infinity,
            delay: i * 0.4,
            ease: "linear",
          }}
        >
          <Heart className="h-8 w-8 fill-current" />
        </motion.div>
      ))}
    </div>
  );
}

function MusicPlayerCard({
  title = "Favorite Song",
  artist = "For her",
  cover = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
  isPlaying = true,
  currentTime = 33,
  duration = 133,
}) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (sec) => {
    if (!Number.isFinite(sec)) sec = 0;
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      className="w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_top_right,_rgba(139,92,246,0.35),_rgba(20,10,40,0.95)_60%)] p-5 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center gap-4">
        <img
          src={cover}
          alt="song cover"
          className="h-20 w-20 rounded-[1.25rem] object-cover shadow-xl sm:h-24 sm:w-24 sm:rounded-[1.5rem]"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-xl font-black text-white sm:text-2xl">
            {title}
          </div>
          <div className="truncate text-base text-white/80 sm:text-lg">
            {artist}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 text-white">
        <span className="w-12 text-left text-sm font-semibold">
          {formatTime(currentTime)}
        </span>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="w-12 text-right text-sm font-semibold">
          -{formatTime(Math.max(duration - currentTime, 0))}
        </span>
      </div>

      <div className="mt-8 flex items-center justify-between text-white">
        <Shuffle className="h-6 w-6 opacity-90 sm:h-7 sm:w-7" />
        <SkipBack className="h-8 w-8 sm:h-10 sm:w-10" />
        <div className="rounded-full bg-white/10 p-3 sm:p-4">
          {isPlaying ? (
            <Pause className="h-10 w-10 sm:h-12 sm:w-12" />
          ) : (
            <Play className="h-10 w-10 sm:h-12 sm:w-12" />
          )}
        </div>
        <SkipForward className="h-8 w-8 sm:h-10 sm:w-10" />
        <Repeat className="h-6 w-6 opacity-90 sm:h-7 sm:w-7" />
      </div>
    </motion.div>
  );
}

function PasswordGate({ onUnlock }) {
  const [input, setInput] = useState("");
  const [comment, setComment] = useState(
    "Enter the secret password, birthday girl ✨"
  );
  const [wrong, setWrong] = useState(false);

  const wrongAudioRef = useRef(null);
  const rightAudioRef = useRef(null);

  useEffect(() => {
    wrongAudioRef.current = new Audio("/mendak-wrong.mp3");
    rightAudioRef.current = new Audio("/mendak.mp3");
  }, []);

  const checkPassword = () => {
    if (input.trim().toLowerCase() === PASSWORD) {
      setWrong(false);
      setComment("Lucky guess 😴");

      if (rightAudioRef.current) {
        rightAudioRef.current.currentTime = 0;
        const audio = rightAudioRef.current;

        const handleEnded = () => {
          audio.onended = null;
          onUnlock();
        };

        audio.onended = handleEnded;

        audio.play().catch(() => {
          audio.onended = null;
          setTimeout(onUnlock, 900);
        });
      } else {
        setTimeout(onUnlock, 900);
      }

      return;
    }

    setWrong(true);
    setComment(frogComments[Math.floor(Math.random() * frogComments.length)]);

    if (wrongAudioRef.current) {
      wrongAudioRef.current.currentTime = 0;
      wrongAudioRef.current.play().catch(() => { });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#1f3b2d,_#07110c_55%)] px-4 py-10 text-white">
      <FloatingHearts />
      <div className="mx-auto flex min-h-[88vh] max-w-6xl flex-col items-center justify-center gap-10 lg:flex-row">
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-1 justify-center"
        >
          <motion.div
            animate={
              wrong
                ? { rotate: [0, -6, 6, -6, 0], scale: [1, 1.04, 1] }
                : { y: [0, -6, 0] }
            }
            transition={wrong ? { duration: 0.6 } : { repeat: Infinity, duration: 2.8 }}
            className="relative"
          >
            <div className="relative h-72 w-72 rounded-full bg-green-400/15 blur-3xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-56 w-56 items-center justify-center rounded-[48%] bg-green-500 shadow-2xl shadow-green-900/50">
                <div className="absolute -top-6 left-8 h-16 w-16 rounded-full bg-green-500" />
                <div className="absolute -top-6 right-8 h-16 w-16 rounded-full bg-green-500" />
                <div className="absolute left-12 top-16 h-10 w-10 rounded-full bg-white" />
                <div className="absolute right-12 top-16 h-10 w-10 rounded-full bg-white" />
                <motion.div
                  animate={wrong ? { x: [-2, 2, -2, 0] } : {}}
                  className="absolute left-[4.2rem] top-[4.7rem] h-4 w-4 rounded-full bg-black"
                />
                <motion.div
                  animate={wrong ? { x: [2, -2, 2, 0] } : {}}
                  className="absolute right-[4.2rem] top-[4.7rem] h-4 w-4 rounded-full bg-black"
                />
                <div className="absolute top-28 h-10 w-14 rounded-full bg-lime-200/80" />
                <motion.div
                  animate={
                    wrong
                      ? { scaleY: [1, 0.2, 1], borderRadius: [20, 40, 20] }
                      : { scaleY: [1, 1.1, 1] }
                  }
                  transition={wrong ? { duration: 0.5 } : { repeat: Infinity, duration: 2.2 }}
                  className={`absolute bottom-12 h-6 w-24 border-4 border-black ${wrong ? "rounded-full" : "rounded-b-full rounded-t-[999px]"
                    } bg-transparent`}
                  style={{ borderTop: "none" }}
                />
                <div className="absolute -right-6 bottom-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-lime-100 shadow-lg backdrop-blur">
                  {wrong ? (
                    <span className="flex items-center gap-2">
                      <Laugh className="h-4 w-4" /> Hehehe
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Smile className="h-4 w-4" /> Ribbit
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full max-w-xl"
        >
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-sm text-lime-100">
              <Sparkles className="h-4 w-4" /> Secret birthday portal
            </div>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl">
              A tiny frog has a question for her...
            </h1>
            <p className="mt-4 text-sm leading-7 text-green-50/85 sm:text-base">
              Enter the password to unlock the surprise. It is case-insensitive,
              so uppercase or lowercase both work. ( Genius banda hu jantha hu akal nahi hai ("THUMHARE PAAS") tho caps laga kar hi type karoge thum)
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-lime-100/80" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && checkPassword()}
                  placeholder="Enter password"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/20 pl-12 pr-4 text-white outline-none placeholder:text-white/40 focus:border-lime-300/50"
                />
              </div>
              <button
                onClick={checkPassword}
                className="h-14 rounded-2xl bg-lime-300 px-6 font-bold text-slate-900 transition hover:scale-[1.02]"
              >
                Unlock
              </button>
            </div>

            <motion.div
              key={comment}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-5 rounded-2xl px-4 py-3 text-sm font-medium ${wrong ? "bg-pink-500/15 text-pink-100" : "bg-white/10 text-lime-50"
                }`}
            >
              {comment}
            </motion.div>

            <div className="mt-6 text-xs uppercase tracking-[0.22em] text-white/45">
              Hint: Nahi doonga khud try karo besharam
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PhotoHunt({ onComplete, onFavoriteReveal, showFavPlayer, favAudioInfo }) {
  const [revealed, setRevealed] = useState(false);
  const [typedStarted, setTypedStarted] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showBurst, setShowBurst] = useState(false);

  const revealedSectionRef = useRef(null);
  const typingCardRef = useRef(null);
  const surpriseButtonRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!revealed) return;

    setShowBurst(true);

    const burstTimer = setTimeout(() => setShowBurst(false), 1800);
    const typeTimer = setTimeout(() => setTypedStarted(true), 500);

    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      const scrollTimer = setTimeout(() => {
        typingCardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 450);

      const buttonTimer = setTimeout(() => {
        surpriseButtonRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 2600);

      return () => {
        clearTimeout(burstTimer);
        clearTimeout(typeTimer);
        clearTimeout(scrollTimer);
        clearTimeout(buttonTimer);
      };
    }

    return () => {
      clearTimeout(burstTimer);
      clearTimeout(typeTimer);
    };
  }, [revealed]);

  const shuffled = useMemo(() => {
    const arr = [...photos];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);


  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] px-4 py-16 text-white">
      <FloatingHearts />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-300/20 bg-pink-300/10 px-4 py-2 text-sm text-pink-100">
            <Search className="h-4 w-4" /> Find my favorite photo of yours
          </div>
          <h2 className="text-3xl font-black sm:text-5xl">
            A little game before the next surprise 💗
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
            One photo is secretly marked as my favorite. Tap around and find it.
          </p>
        </motion.div>

        <div className={`grid gap-8 ${revealed ? "xl:grid-cols-[1fr_380px]" : ""}`}>
          <div className="relative">
            <AnimatePresence>
              {showBurst && (
                <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 1, scale: 0.6, x: 0, y: 0 }}
                      animate={{
                        opacity: 0,
                        scale: 1.2,
                        x: (i % 2 === 0 ? 1 : -1) * (40 + i * 8),
                        y: -80 - i * 12,
                        rotate: i * 18,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="absolute left-1/2 top-[32%] h-3 w-3 rounded-full bg-pink-300"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            <div className="relative min-h-[520px] rounded-[2rem] border border-white/10 bg-white/5 p-4 backdrop-blur sm:min-h-[560px] sm:p-6">
              {shuffled.map((photo, index) => {
                const top = [8, 24, 12, 42, 58, 18, 64, 36][index % 8];
                const left = [5, 55, 28, 72, 10, 44, 68, 22][index % 8];
                const rotate = [-8, 5, -12, 9, -6, 12, -4, 7][index % 8];

                return (
                  <motion.button
                    key={photo.id}
                    drag
                    dragMomentum={false}
                    dragElastic={0.12}
                    dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
                    whileDrag={{ scale: 1.06, zIndex: 60 }}
                    whileHover={{ scale: 1.04, rotate: 0, zIndex: 40 }}
                    animate={{ y: [0, -8, 0], rotate: [rotate, rotate + 2, rotate] }}
                    transition={{
                      repeat: Infinity,
                      duration: 4 + (index % 3),
                      ease: "easeInOut",
                    }}
                    onClick={() => setSelectedPhoto(photo)}
                    className="absolute w-24 rounded-2xl border border-white/10 bg-white/10 p-2 shadow-2xl shadow-black/30 sm:w-32 md:w-40"
                    style={{
                      top: `${top}%`,
                      left: `${left}%`,
                      transform: `rotate(${rotate}deg)`,
                      touchAction: "none",
                    }}
                  >
                    <img
                      src={photo.src}
                      alt="memory"
                      className="h-28 w-full rounded-xl object-cover sm:h-36 md:h-44"
                      draggable={false}
                    />
                    <div className="mt-2 text-center text-[10px] text-white/70 sm:text-xs">
                      {isMobile ? "drag or tap me" : "drag or tap me"}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {selectedPhoto && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 px-3 py-4 sm:items-center sm:px-4"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-full max-w-md rounded-t-[2rem] rounded-b-[1.5rem] border border-white/10 bg-[#0b1020] p-3 shadow-2xl sm:rounded-[2rem] sm:p-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={selectedPhoto.src}
                      alt="preview"
                      className="h-[58vh] w-full rounded-[1.25rem] object-cover sm:h-[420px] sm:rounded-[1.5rem]"
                    />

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="text-sm text-pink-100">
                        {selectedPhoto.favorite
                          ? "Ahaaaa, you found the favorite one (sundar hai yeh ladki) 💖"
                          : "Not this one 😌"}
                      </div>

                      <button
                        onClick={() => {
                          if (selectedPhoto.favorite) {
                            if (navigator.vibrate) {
                              navigator.vibrate([120, 60, 120]);
                            }
                            setRevealed(true);
                            onFavoriteReveal?.();
                          }
                          setSelectedPhoto(null);
                        }}
                        className="rounded-xl bg-pink-300 px-4 py-2 text-sm font-bold text-slate-900"
                      >
                        {selectedPhoto.favorite ? "Reveal it" : "Close"}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {revealed && (
                <motion.div
                  ref={revealedSectionRef}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-16 grid gap-6 rounded-[2rem] border border-pink-300/20 bg-pink-400/10 p-4 backdrop-blur-xl md:grid-cols-2 md:gap-8 md:p-8"
                >
                  <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/20 p-3">
                    <motion.img
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8 }}
                      src={photos.find((p) => p.favorite)?.src}
                      alt="favorite"
                      className="h-full min-h-[300px] w-full rounded-[1.4rem] object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 180, damping: 12 }}
                      className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-pink-100"
                    >
                      <Star className="h-4 w-4 fill-current" /> You found it
                    </motion.div>

                    <h3 className="text-2xl font-black sm:text-4xl">
                      This one is my favorite ✨
                    </h3>

                    <div
                      ref={typingCardRef}
                      className="mt-5 rounded-2xl bg-black/20 p-4 ring-1 ring-white/10"
                    >
                      <Typewriter text={typingMessage} start={typedStarted} />
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: typedStarted ? 1 : 0, y: typedStarted ? 0 : 10 }}
                      transition={{ delay: 0.6 }}
                      className="mt-4 text-sm text-pink-100/90"
                    >
                      Scroll a little more, birthday girl ✨
                    </motion.div>

                    {typeof window !== "undefined" && window.innerWidth < 768 && typedStarted && (
                      <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.4 }}
                        className="mt-3 text-center text-pink-200"
                      >
                        <ChevronDown className="mx-auto h-5 w-5" />
                      </motion.div>
                    )}

                    <button
                      ref={surpriseButtonRef}
                      onClick={onComplete}
                      className="mt-6 w-full rounded-2xl bg-pink-300 px-6 py-4 font-bold text-slate-900 transition hover:scale-[1.02] sm:w-fit"
                    >
                      Reveal my surprise
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {revealed && showFavPlayer && (
              <div className="xl:sticky xl:top-6 xl:self-start">
                <MusicPlayerCard
                  title="Favorite Memory"
                  artist="Playing for you"
                  cover={photos.find((p) => p.favorite)?.src}
                  isPlaying={true}
                  currentTime={favAudioInfo?.currentTime ?? 0}
                  duration={favAudioInfo?.duration ?? 1}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function CakeSurprise({ onComplete, showFavPlayer, favAudioInfo }) {
  const [blowProgress, setBlowProgress] = useState(0);
  const [candlesOut, setCandlesOut] = useState(false);
  const [cutProgress, setCutProgress] = useState(0);
  const [cutDone, setCutDone] = useState(false);
  const intervalRef = useRef(null);

  const startBlowing = () => {
    if (candlesOut) return;

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setBlowProgress((prev) => {
        const next = Math.min(prev + 6, 100);
        if (next >= 100) {
          clearInterval(intervalRef.current);
          setCandlesOut(true);
        }
        return next;
      });
    }, 90);
  };

  const stopBlowing = () => {
    clearInterval(intervalRef.current);
  };

  const handleCut = () => {
    if (!candlesOut) return;
    const next = Math.min(cutProgress + 20, 100);
    setCutProgress(next);
    if (next >= 100) setCutDone(true);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#381126,_#090510_60%)] px-4 py-16 text-white">
      <FloatingHearts />
      <div className="mx-auto max-w-7xl">
        <div className={`grid gap-8 ${showFavPlayer ? "xl:grid-cols-[1fr_380px]" : ""}`}>
          <div>
            <div className="text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300/20 bg-yellow-300/10 px-4 py-2 text-sm text-yellow-100">
                <CakeSlice className="h-4 w-4" /> Birthday cake time
              </div>
              <h2 className="text-3xl font-black sm:text-5xl">
                Make a wish, then blow out the candles 🎂
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Hold the button to blow the candles. After that, tap the knife a few
                times to cut the cake.
              </p>
            </div>

            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative flex min-h-[420px] items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="relative w-full max-w-md">
                  <motion.div
                    animate={candlesOut ? { scale: [1, 1.02, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="mx-auto h-52 rounded-[2rem] bg-gradient-to-b from-pink-200 to-pink-400 shadow-[0_30px_80px_rgba(255,105,180,0.25)]"
                  >
                    <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border-4 border-white/20">
                      <div className="mb-3 text-lg font-black text-pink-900">
                        Happy Birthday
                      </div>
                      <div className="flex gap-8 pt-1">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="relative flex flex-col items-center">
                            <div className="h-16 w-2 rounded-full bg-white/80" />
                            <AnimatePresence>
                              {!candlesOut && (
                                <motion.div
                                  initial={{ opacity: 0.8, scale: 1 }}
                                  animate={{
                                    opacity: [0.8, 1, 0.8],
                                    scale: [1, 1.1, 1],
                                    y: [0, -2, 0],
                                  }}
                                  exit={{ opacity: 0, scale: 0.4, y: -18 }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 0.7,
                                    delay: i * 0.1,
                                  }}
                                  className="absolute -top-6 h-7 w-5 rounded-full bg-gradient-to-b from-yellow-200 via-orange-400 to-red-500 blur-[0.3px]"
                                  style={{
                                    clipPath:
                                      "polygon(50% 0%, 80% 35%, 100% 75%, 50% 100%, 0 75%, 20% 35%)",
                                  }}
                                />
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ x: -120, opacity: 0 }}
                    animate={
                      candlesOut
                        ? {
                          x: cutDone ? 80 : 20,
                          y: cutDone ? 36 : 0,
                          rotate: cutDone ? 20 : 8,
                          opacity: 1,
                        }
                        : { x: -120, opacity: 0.55 }
                    }
                    transition={{ type: "spring", stiffness: 120, damping: 16 }}
                    className="absolute bottom-0 left-0"
                  >
                    <button
                      onClick={handleCut}
                      className={`rounded-full border px-5 py-3 text-sm font-bold shadow-xl ${candlesOut
                        ? "border-white/20 bg-white/10 text-white"
                        : "cursor-not-allowed border-white/10 bg-white/5 text-white/40"
                        }`}
                    >
                      🔪 Tap knife to cut
                    </button>
                  </motion.div>

                  <AnimatePresence>
                    {cutDone && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 text-center text-sm font-semibold text-pink-100"
                      >
                        Cake cut successfully. Your final surprise is ready ✨
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="rounded-2xl bg-black/20 p-4">
                  <div className="text-sm font-semibold text-white/80">Blow meter</div>
                  <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-white"
                      style={{ width: `${blowProgress}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-white/60">
                    Hold to fill the meter and blow out the candles.
                  </div>
                </div>

                <button
                  onMouseDown={startBlowing}
                  onMouseUp={stopBlowing}
                  onMouseLeave={stopBlowing}
                  onTouchStart={startBlowing}
                  onTouchEnd={stopBlowing}
                  className="mt-5 w-full rounded-2xl bg-cyan-300 px-6 py-4 font-black text-slate-900 transition hover:scale-[1.02]"
                >
                  {candlesOut ? "Candles blown out 💨" : "Press and hold to blow 💨"}
                </button>

                <div className="mt-5 rounded-2xl bg-black/20 p-4 text-sm leading-7 text-slate-300">
                  {candlesOut ? (
                    <>Now tap the knife until the cake is cut.</>
                  ) : (
                    <>First, help her blow out the candles. Then the cutting part unlocks.</>
                  )}
                </div>

                <div className="mt-5 rounded-2xl bg-black/20 p-4">
                  <div className="text-sm font-semibold text-white/80">
                    Cake cut progress
                  </div>
                  <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-pink-300 to-yellow-200"
                      style={{ width: `${cutProgress}%` }}
                    />
                  </div>
                </div>

                {cutDone && (
                  <button
                    onClick={onComplete}
                    className="mt-6 w-full rounded-2xl bg-pink-300 px-6 py-4 font-black text-slate-900 transition hover:scale-[1.02]"
                  >
                    Open the letter
                  </button>
                )}
              </div>
            </div>
          </div>

          {showFavPlayer && (
            <div className="xl:sticky xl:top-6 xl:self-start">
              <MusicPlayerCard
                title="Favorite Memory"
                artist="Playing for you"
                cover={photos.find((p) => p.favorite)?.src}
                isPlaying={true}
                currentTime={favAudioInfo?.currentTime ?? 0}
                duration={favAudioInfo?.duration ?? 1}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FinalLetter({ onOpened }) {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative min-h-screen bg-[#070513] px-4 py-16 text-white">
      <FloatingHearts />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-300/10 px-4 py-2 text-sm text-purple-100">
          <Mail className="h-4 w-4" /> One last thing
        </div>
        <h2 className="text-center text-3xl font-black sm:text-5xl">
          A letter from me to you 💌
        </h2>
        <p className="mt-4 max-w-2xl text-center text-sm leading-7 text-slate-300 sm:text-base">
          Abb ithna kuch kiya hi hai tho ache ache photos bhejo mujhe 😴🤲🏻
        </p>

        <div className="mt-12 flex w-full justify-center">
          <div className="relative flex h-[660px] w-full max-w-3xl items-center justify-center">
            <motion.button
              onClick={() => {
                if (!opened) {
                  setOpened(true);
                  onOpened?.();
                }
              }}
              whileHover={{ scale: 1.02 }}
              className="relative h-72 w-[22rem] sm:w-[30rem]"
            >
              <motion.div
                animate={opened ? { rotateX: -180, y: -20 } : { rotateX: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-x-0 top-0 z-20 h-36 origin-top rounded-t-[2rem] bg-pink-300"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              />

              <div className="absolute inset-0 rounded-[2rem] bg-pink-200 shadow-2xl shadow-pink-900/30" />
              <div className="absolute inset-x-0 bottom-0 h-40 rounded-b-[2rem] bg-pink-300" />
              <div
                className="absolute inset-y-0 left-0 w-1/2 rounded-l-[2rem] bg-pink-400"
                style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
              />
              <div
                className="absolute inset-y-0 right-0 w-1/2 rounded-r-[2rem] bg-pink-400"
                style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
              />

              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={opened ? { y: -90, opacity: 1 } : { y: 60, opacity: 0 }}
                transition={{ duration: 1, delay: 0.55 }}
                className="absolute left-1/2 top-20 z-10 w-[88%] -translate-x-1/2 rounded-[1.5rem] bg-white p-6 text-left shadow-2xl sm:p-8"
              >
                <div className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500">
                  Dear mendak,
                </div>
                <p className="text-sm leading-7 text-slate-700 sm:text-base">
                  Chaand bhi sharma jaaye apki roshni ke saamne,
                  Phool bhi jhuk jaaye apki saadgi ke saamne,
                  Aaj ka din hai aapka, khushiyon se bhar jaaye,
                  Har dua lage aapko, aur har khwaab sach ho jaaye.

                  Janamdin ki dher saari khushiyan…
                  Aap hamesha yun hi muskuraati rahe 💫

                  Hai aap ek aisi kahani meri zindagi ki,
                  Jise hum hazaar baar bhi padhein, toh har baar naya sa lage,
                  Aur har dafa use phir se padhne ka khwaab saj jaaye…
                  I dont have many goals for myself as you know,
                  But i wish and i wish from my heart that you win in life,
                  May allah be with you through your whole journey,
                  thume jo haasil ho jo thum maango poore shiddat se
                  Aameen ya rabbal al'aamen 🤍🤲🏻
                </p>
                <p className="mt-5 text-sm font-semibold text-slate-800">
                  — From the middle of my heart (zyada neeche nahi jaunga 😏)
                </p>
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [stage, setStage] = useState("gate");
  const [activeTrack, setActiveTrack] = useState(null);
  const [favPlayerVisible, setFavPlayerVisible] = useState(false);
  const [audioTick, setAudioTick] = useState(0);

  const bgMusicRef = useRef(null);
  const favMusicRef = useRef(null);
  const letterMusicRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  useEffect(() => {
    bgMusicRef.current = new Audio("/main.mp3");
    bgMusicRef.current.loop = true;

    favMusicRef.current = new Audio("/fav.mp3");
    favMusicRef.current.loop = true;

    letterMusicRef.current = new Audio("/letter.mp3");
    letterMusicRef.current.loop = false;

    const tick = setInterval(() => {
      setAudioTick((prev) => prev + 1);
    }, 500);

    return () => {
      clearInterval(tick);

      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }

      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }

      if (favMusicRef.current) {
        favMusicRef.current.pause();
        favMusicRef.current = null;
      }

      if (letterMusicRef.current) {
        letterMusicRef.current.pause();
        letterMusicRef.current = null;
      }
    };
  }, []);

  const fadeInAudio = (audio) => {
    if (!audio) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    audio.volume = 0;
    audio.play().catch(() => { });

    let vol = 0;
    fadeIntervalRef.current = setInterval(() => {
      vol += 0.05;
      audio.volume = Math.min(vol, 1);

      if (vol >= 1) {
        clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
    }, 150);
  };

  const startMainMusic = () => {
    const audio = bgMusicRef.current;
    const fav = favMusicRef.current;
    const letter = letterMusicRef.current;

    if (fav) {
      fav.pause();
      fav.currentTime = 0;
    }

    if (letter) {
      letter.pause();
      letter.currentTime = 0;
    }

    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    setActiveTrack("main");
    setFavPlayerVisible(false);
    fadeInAudio(audio);
  };

  const switchToFavMusic = () => {
    const main = bgMusicRef.current;
    const fav = favMusicRef.current;
    const letter = letterMusicRef.current;

    if (main) {
      main.pause();
      main.currentTime = 0;
    }

    if (letter) {
      letter.pause();
      letter.currentTime = 0;
    }

    if (fav) {
      fav.pause();
      fav.currentTime = 0;
      setActiveTrack("fav");
      setFavPlayerVisible(true);
      fadeInAudio(fav);
    }
  };

  const playLetterMusic = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current.currentTime = 0;
    }

    if (favMusicRef.current) {
      favMusicRef.current.pause();
      favMusicRef.current.currentTime = 0;
    }

    if (letterMusicRef.current) {
      letterMusicRef.current.pause();
      letterMusicRef.current.currentTime = 0;
      setFavPlayerVisible(false);
      setActiveTrack("letter");
      fadeInAudio(letterMusicRef.current);
    }
  };

  const favAudioInfo = {
    currentTime: favMusicRef.current?.currentTime ?? 0,
    duration: favMusicRef.current?.duration || 133,
    tick: audioTick,
  };

  return (
    <main className="min-h-screen bg-black font-sans">
      <AnimatePresence mode="wait">
        {stage === "gate" && (
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PasswordGate
              onUnlock={() => {
                startMainMusic();
                setStage("hunt");
              }}
            />
          </motion.div>
        )}

        {stage === "hunt" && (
          <motion.div
            key="hunt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PhotoHunt
              onComplete={() => setStage("cake")}
              onFavoriteReveal={() => {
                if (activeTrack !== "fav") {
                  switchToFavMusic();
                }
              }}
              showFavPlayer={favPlayerVisible}
              favAudioInfo={favAudioInfo}
            />
          </motion.div>
        )}

        {stage === "cake" && (
          <motion.div
            key="cake"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CakeSurprise
              onComplete={() => setStage("letter")}
              showFavPlayer={favPlayerVisible}
              favAudioInfo={favAudioInfo}
            />
          </motion.div>
        )}

        {stage === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FinalLetter
              onOpened={() => {
                playLetterMusic();
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}