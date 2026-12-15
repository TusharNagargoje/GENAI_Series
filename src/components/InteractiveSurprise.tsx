import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { SURPRISE_MESSAGE } from '../data/content';

interface InteractiveSurpriseProps {
  onReplayMagic: () => void;
}

export function InteractiveSurprise({ onReplayMagic }: InteractiveSurpriseProps) {
  const [isOpened, setIsOpened] = useState(false);

  const fireEditorialConfetti = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const palette = ['#6B0F24', '#C9A45C', '#E5CA8C', '#F5DDE0', '#C88A94'];

    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.65 },
      colors: palette,
      ticks: 220,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors: palette,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors: palette,
      });
    }, 240);
  };

  const handleOpen = () => {
    setIsOpened(true);
    fireEditorialConfetti();
  };

  const handleReplayClick = () => {
    setIsOpened(false);
    onReplayMagic();
  };

  return (
    <section
      id="surprise"
      className="relative overflow-hidden bg-gradient-to-b from-[#141112] via-[#3A0714] to-[#141112] py-24 text-[#FAF5EF] sm:py-32"
    >
      {/* Ambient Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A45C]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#E5CA8C] uppercase"
        >
          <Gift className="h-3.5 w-3.5" />
          <span>FINALE • THE LITTLE SURPRISE</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="font-serif text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Okay, Miss Baghu.{' '}
          <span className="italic text-[#F5DDE0]">One last thing...</span>
        </motion.h2>

        {/* Central Gift Box Stage */}
        <div className="mt-12 flex flex-col items-center justify-center">
          {!isOpened ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Luxury Cherry & Gold Gift Box */}
              <motion.button
                type="button"
                onClick={handleOpen}
                data-cursor="OPEN"
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Open your birthday surprise gift box"
                className="group relative mb-9 flex flex-col items-center focus:outline-none"
              >
                {/* Floating Sparkles around gift */}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.4, 1, 0.4], y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute -top-6 -left-8 text-[#E5CA8C]"
                >
                  ✦
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.6 }}
                  className="absolute -top-4 -right-8 text-[#F5DDE0]"
                >
                  ✧
                </motion.span>

                {/* Bow */}
                <div className="relative z-20 flex items-center justify-center">
                  <div className="h-6 w-9 -rotate-12 rounded-full border-2 border-[#E5CA8C] bg-[#C9A45C]/30" />
                  <div className="-ml-2 h-6 w-9 rotate-12 rounded-full border-2 border-[#E5CA8C] bg-[#C9A45C]/30" />
                  <div className="absolute h-4 w-4 rounded-full bg-[#E5CA8C] shadow-md" />
                </div>

                {/* Gift Lid */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 h-9 w-48 rounded-t-sm border border-[#E5CA8C]/60 bg-gradient-to-r from-[#6B0F24] via-[#8C1630] to-[#6B0F24] shadow-lg sm:w-56"
                >
                  {/* Vertical Ribbon on Lid */}
                  <div className="mx-auto h-full w-7 bg-gradient-to-b from-[#E5CA8C] to-[#C9A45C]" />
                </motion.div>

                {/* Gift Base */}
                <div className="relative h-36 w-44 rounded-b-sm border-x border-b border-[#E5CA8C]/45 bg-gradient-to-b from-[#4A0817] to-[#2B060F] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.85)] sm:h-40 sm:w-52">
                  {/* Vertical Ribbon */}
                  <div className="mx-auto h-full w-7 bg-gradient-to-b from-[#C9A45C] to-[#9E7734]" />
                  {/* Horizontal Ribbon */}
                  <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-r from-[#C9A45C] via-[#E5CA8C] to-[#C9A45C] opacity-90" />
                  {/* Gift Tag */}
                  <div className="absolute right-3 bottom-3 rotate-[-6deg] rounded-xs bg-[#FAF5EF] px-2.5 py-1 font-hand text-sm font-bold text-[#6B0F24] shadow-md">
                    for Sampada
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleOpen}
                data-cursor="GIFT"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E5CA8C]/75 bg-gradient-to-r from-[#6B0F24] to-[#8C1630] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#FAF5EF] uppercase shadow-[0_20px_45px_-12px_rgba(201,164,92,0.45)] transition-all hover:brightness-110 sm:text-sm"
              >
                <span>OPEN YOUR SURPRISE 🎁</span>
              </motion.button>
            </motion.div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="paper-texture relative w-full rounded-sm border-2 border-[#C9A45C]/75 p-7 text-[#141112] shadow-[0_32px_90px_-18px_rgba(201,164,92,0.45)] sm:p-12"
              >
                {/* Sparkle Badge */}
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#4A0817] text-[#E5CA8C] shadow-md">
                  <Sparkles className="h-5 w-5" />
                </div>

                <h3 className="font-serif text-2xl font-bold tracking-tight text-[#6B0F24] sm:text-4xl">
                  {SURPRISE_MESSAGE.headline}
                </h3>

                <div className="mx-auto mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#221C1E]/90 sm:text-lg">
                  {SURPRISE_MESSAGE.body.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <p className="mt-8 font-serif text-2xl font-bold italic tracking-wide text-[#4A0817] sm:text-3xl">
                  {SURPRISE_MESSAGE.closing}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[#6B0F24]/15 pt-7">
                  <button
                    type="button"
                    onClick={fireEditorialConfetti}
                    className="inline-flex items-center gap-2 rounded-full border border-[#6B0F24]/25 bg-[#FAF5EF] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#6B0F24] uppercase transition-colors hover:bg-[#F5DDE0]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#C9A45C]" />
                    <span>More Sparkles</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplayClick}
                    data-cursor="REPLAY"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C] bg-[#4A0817] px-6 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FAF5EF] uppercase shadow-md transition-colors hover:bg-[#6B0F24]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#E5CA8C]" />
                    <span>REPLAY THE MAGIC</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Footer Signature */}
        <footer className="mt-20 border-t border-[#FAF5EF]/12 pt-8 text-center text-xs text-[#FAF5EF]/55">
          <p className="font-serif italic tracking-wider text-[#E5CA8C]/85">
            THE SAMPADA ISSUE • CRAFTED FOR MISS BAGHU
          </p>
          <p className="mt-1.5 font-hand text-lg text-[#C88A94]">
            made with a little extra effort &amp; zero chill
          </p>
        </footer>
      </div>
    </section>
  );
}
