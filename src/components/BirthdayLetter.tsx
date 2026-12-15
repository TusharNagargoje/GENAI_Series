import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Feather, RotateCcw, FastForward } from 'lucide-react';
import { BIRTHDAY_LETTER_PARAGRAPHS, LETTER_SIGNATURE } from '../data/content';

const FULL_TEXT = BIRTHDAY_LETTER_PARAGRAPHS.join('\n\n');

export function BirthdayLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const [typedCount, setTypedCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!isInView || hasStarted) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setHasStarted(true);
    if (prefersReduced) {
      setTypedCount(FULL_TEXT.length);
      setIsDone(true);
    }
  }, [isInView, hasStarted]);

  useEffect(() => {
    if (!hasStarted || isDone) return;

    if (typedCount >= FULL_TEXT.length) {
      setIsDone(true);
      return;
    }

    const nextChar = FULL_TEXT[typedCount];
    // Subtle natural cadence: tiny pause at punctuation/newlines, brisk on letters
    const delay =
      nextChar === '\n' ? 95 : nextChar === '.' || nextChar === '!' ? 55 : 16;

    const timer = window.setTimeout(() => {
      // Reveal 2 chars at a time on normal letters so reading feels fluid, never sluggish
      const step = nextChar === '\n' || nextChar === '.' ? 1 : 2;
      setTypedCount((prev) => Math.min(FULL_TEXT.length, prev + step));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [hasStarted, isDone, typedCount]);

  const handleInstantReveal = () => {
    setHasStarted(true);
    setTypedCount(FULL_TEXT.length);
    setIsDone(true);
  };

  const handleReplay = () => {
    setHasStarted(true);
    setTypedCount(0);
    setIsDone(false);
  };

  const visibleText = FULL_TEXT.slice(0, typedCount);
  const visibleParagraphs = visibleText.split('\n\n');

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EF] via-[#F5E7E9] to-[#FAF5EF] py-20 sm:py-28"
    >
      {/* Subtle dusty rose background washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#C88A94]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[#C9A45C]/15 blur-3xl"
      />

      <div ref={containerRef} className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#6B0F24] uppercase">
            <Feather className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span>CHAPTER 02 • ON PAPER</span>
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#141112] sm:text-5xl">
            A LITTLE BIRTHDAY <span className="italic text-[#6B0F24]">LETTER</span>
          </h2>
          <p className="mt-2 font-hand text-xl text-[#6B0F24]/85 sm:text-2xl">
            (no over-the-top dramatic speech, just honest words)
          </p>
        </motion.div>

        {/* Stationery Paper Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="paper-texture relative rounded-sm border border-[#C9A45C]/45 p-6 shadow-[0_26px_65px_-22px_rgba(74,8,23,0.28)] sm:p-10 md:p-14"
        >
          {/* Decorative Washi Tape & Wax Seal */}
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 left-8 h-6 w-24 -rotate-3 sm:left-14"
          />

          {/* Top Bar inside Stationery */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#6B0F24]/15 pb-4">
            <div className="flex items-center gap-3">
              {/* Wax Seal */}
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5CA8C]/60 bg-gradient-to-br from-[#8C1630] to-[#4A0817] font-serif text-sm italic text-[#FAF5EF] shadow-md">
                MB
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#6B0F24]/70 uppercase">
                  ADDRESSED TO
                </p>
                <p className="font-serif text-base font-semibold text-[#141112]">
                  Sampada (aka Miss Baghu)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isDone ? (
                <button
                  type="button"
                  onClick={handleInstantReveal}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#6B0F24]/25 bg-[#FAF5EF] px-3.5 py-1.5 text-xs font-medium text-[#6B0F24] transition-colors hover:bg-[#6B0F24] hover:text-[#FAF5EF]"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  <span>Show Full Letter</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/45 bg-[#FAF5EF] px-3.5 py-1.5 text-xs font-medium text-[#4A0817] transition-colors hover:border-[#6B0F24]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#C9A45C]" />
                  <span>Replay Typing</span>
                </button>
              )}
            </div>
          </div>

          {/* Letter Body with subtle ruled lines */}
          <div className="letter-lines relative min-h-[340px] space-y-5 text-[15px] leading-[1.9] text-[#1F1A1B] sm:text-[17px] sm:leading-[2]">
            {visibleParagraphs.map((para, idx) => {
              const isGreeting = idx === 0;
              const isPS = para.startsWith('P.S.');
              return (
                <p
                  key={idx}
                  className={
                    isGreeting
                      ? 'font-serif text-xl font-semibold italic text-[#6B0F24] sm:text-2xl'
                      : isPS
                        ? 'rounded-xs border-l-2 border-[#C9A45C] bg-[#F5DDE0]/35 px-4 py-2 font-medium text-[#4A0817]'
                        : ''
                  }
                >
                  {para}
                  {!isDone && idx === visibleParagraphs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#6B0F24] align-middle"
                    />
                  )}
                </p>
              );
            })}

            {/* Signature block appears softly once typing completes */}
            <motion.div
              initial={false}
              animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 10 }}
              transition={{ duration: 0.6 }}
              className="mt-10 border-t border-[#6B0F24]/15 pt-6 text-right"
            >
              <p className="text-sm italic text-[#221C1E]/75">{LETTER_SIGNATURE.line1}</p>
              <p className="mt-1 font-hand text-2xl font-semibold text-[#6B0F24] sm:text-3xl">
                {LETTER_SIGNATURE.line2}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
