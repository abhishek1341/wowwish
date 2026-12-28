"use client";

import { useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";

// Personalise here.
const NAME = "Zee";
const PHOTO_CAPTIONS = ["Main character", "Content mode: on", "Kathiyawadi glow", "Mid-story", "Off duty", "Birthday girl"];
const SWATS_TO_WIN = 7;
const SPOTS = [[20, 25], [70, 15], [45, 60], [12, 70], [78, 68], [50, 20], [28, 48]];

function Photo({ n, caption, className = "" }: { n: number; caption: string; className?: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <figure className={`rounded-2xl bg-white p-2 shadow-lg ${className}`}>
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-200 to-pink-300">
        {missing ? (
          <span className="text-sm font-semibold text-rose-900">Photo {n}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/birthday-zee/${n}.jpg`}
            alt={caption}
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setMissing(true)}
            ref={(el) => { if (el?.complete && !el.naturalWidth) setMissing(true); }}
          />
        )}
      </div>
      <figcaption className="py-2 text-center text-sm font-medium">{caption}</figcaption>
    </figure>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-md px-5 py-10 text-center"
    >
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      {children}
    </motion.section>
  );
}

const button = "rounded-full bg-rose-600 px-6 py-3 font-semibold text-white shadow-lg active:scale-95";

export default function BirthdayZee() {
  const audio = useRef<HTMLAudioElement>(null);
  const [music, setMusic] = useState(false);
  const [swats, setSwats] = useState(0);
  const [answer, setAnswer] = useState<"sindhi" | "gujarati" | null>(null);
  const [wished, setWished] = useState(false);

  const toggleMusic = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => setMusic(false));
    else el.pause();
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-hidden bg-gradient-to-b from-amber-50 via-rose-50 to-pink-100 text-stone-800">
        <audio ref={audio} src="/assets/birthday-bg-music.mp3" loop preload="none" onPlay={() => setMusic(true)} onPause={() => setMusic(false)} />
        <button onClick={toggleMusic} className="fixed right-3 top-3 z-20 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold shadow">
          {music ? "Pause music" : "Play music"}
        </button>

        <header className="mx-auto max-w-md px-5 pb-6 pt-20 text-center">
          <p className="font-semibold text-rose-600">Kem cho, birthday girl!</p>
          <h1 className="mb-6 mt-2 text-4xl font-extrabold">Happy Birthday, {NAME} 🎂</h1>
          <Photo n={1} caption="The one, the only" className="mx-auto max-w-xs rotate-2" />
        </header>

        <Section title="Mosquito Hunter Challenge 🦟">
          <p className="mb-4">Your reputation is on the line. Swat {SWATS_TO_WIN}!</p>
          <div className="relative h-64 rounded-3xl bg-white shadow-inner">
            {swats < SWATS_TO_WIN ? (
              <motion.button
                aria-label="Swat the mosquito"
                onClick={() => setSwats((s) => s + 1)}
                className="absolute -ml-7 -mt-7 h-14 w-14 text-4xl"
                animate={{ left: `${SPOTS[swats][0]}%`, top: `${SPOTS[swats][1]}%` }}
                initial={false}
              >
                🦟
              </motion.button>
            ) : (
              <p className="grid h-full place-items-center px-6 text-xl font-bold">Undefeated. Mosquitoes have declared a holiday on your birthday. 🏆</p>
            )}
          </div>
          <p className="mt-3 font-semibold" aria-live="polite">Score: {swats}/{SWATS_TO_WIN}</p>
        </Section>

        <Section title="Quick quiz: who is Zee?">
          <div className="flex justify-center gap-3">
            <button className={button} onClick={() => setAnswer("sindhi")}>Sindhi</button>
            <button className={button} onClick={() => setAnswer("gujarati")}>Gujarati</button>
          </div>
          <p className="mt-4 min-h-[3rem] font-semibold" aria-live="polite">
            {answer === "sindhi" && "Wrong! Please go watch the explanation again. 😄"}
            {answer === "gujarati" && "Correct! Pure Gujarati, Kathiyawadi, Thakkar. Case closed."}
          </p>
        </Section>

        <Section title="The Zee photo dump">
          <div className="grid grid-cols-2 gap-3">
            {PHOTO_CAPTIONS.slice(1).map((caption, i) => (
              <Photo key={caption} n={i + 2} caption={caption} className={i % 2 ? "rotate-1" : "-rotate-1"} />
            ))}
          </div>
        </Section>

        <Section title="Your birthday wish">
          {wished ? (
            <p className="text-lg font-semibold">May your reels go viral, your laughs stay loud, and your room stay mosquito-free. Jalsa karo! 🎉</p>
          ) : (
            <button className={button} onClick={() => setWished(true)}>Blow the candles 🕯️</button>
          )}
        </Section>

        <Section title="Screenshot this for your story 📸">
          <div className="mx-auto flex aspect-[9/16] max-w-[17rem] flex-col items-center justify-center gap-5 rounded-3xl bg-gradient-to-br from-rose-600 to-amber-500 p-6 text-white shadow-2xl">
            <span className="text-6xl">🎂</span>
            <p className="text-3xl font-extrabold">Birthday girl {NAME}</p>
            <p className="font-semibold">Officially Kathiyawadi.<br />Professionally anti-mosquito.</p>
            <p className="text-xs opacity-90">Made with love by WowWish · wowwish.in</p>
          </div>
        </Section>
      </main>
    </MotionConfig>
  );
}
