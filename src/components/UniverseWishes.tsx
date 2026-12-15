import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Eye } from 'lucide-react';
import { UNIVERSE_WISHES } from '../data/content';

export function UniverseWishes() {
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const revealAll = () => {
    setRevealedIds(UNIVERSE_WISHES.map((w) => w.id));
  };

  const allRevealed = revealedIds.length === UNIVERSE_WISHES.length;

  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EF] via-[#F7E9EB] to-[#FAF5EF] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#C88A94]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-16 h-80 w-80 rounded-full bg-[#C9A45C]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Progress */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#6B0F24] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>CHAPTER 06 • THINGS I HOPE FOR YOU</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="font-serif text-3xl leading-[1.08] font-bold tracking-tight text-[#141112] sm:text-5xl"
            >
              A FEW THINGS THE UNIVERSE{' '}
              <span className="italic text-[#6B0F24]">BETTER GET RIGHT</span> FOR YOU.
            </motion.h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-[#6B0F24]/20 bg-[#FAF5EF] px-4 py-2 text-xs font-semibold tracking-wider text-[#4A0817]">
              {revealedIds.length} / {UNIVERSE_WISHES.length} REVEALED
            </span>
            {!allRevealed && (
              <button
                type="button"
                onClick={revealAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/60 bg-[#4A0817] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF5EF] transition-colors hover:bg-[#6B0F24]"
              >
                <Eye className="h-3.5 w-3.5 text-[#E5CA8C]" />
                <span>Reveal All</span>
              </button>
            )}
          </div>
        </div>

        {/* 8 Interactive Flip / Reveal Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {UNIVERSE_WISHES.map((wish, idx) => {
            const isRevealed = revealedIds.includes(wish.id);
            return (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                className="perspective-1000 h-56 sm:h-60"
              >
                <motion.button
                  type="button"
                  onClick={() => toggleCard(wish.id)}
                  data-cursor={isRevealed ? 'FLIP' : 'OPEN'}
                  animate={{ rotateY: isRevealed ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative h-full w-full cursor-pointer text-left focus:outline-none"
                  aria-pressed={isRevealed}
                >
                  {/* Sealed Front Side */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-sm border border-[#C9A45C]/50 bg-gradient-to-br from-[#4A0817] via-[#6B0F24] to-[#2B0710] p-5 text-[#FAF5EF] shadow-[0_18px_36px_-18px_rgba(74,8,23,0.75)] transition-transform hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#E5CA8C]">
                        {wish.tag}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#E5CA8C]/80" />
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CA8C]/60 bg-[#FAF5EF]/10 font-serif text-lg italic text-[#E5CA8C]">
                        0{wish.id}
                      </div>
                      <p className="font-serif text-base italic text-[#F5DDE0]">
                        Tap to open this wish
                      </p>
                    </div>

                    <div className="text-center text-[10px] font-medium tracking-[0.24em] text-[#FAF5EF]/60 uppercase">
                      SEALED FOR SAMPADA
                    </div>
                  </div>

                  {/* Revealed Back Side */}
                  <div className="paper-texture backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-sm border border-[#C9A45C]/65 p-5 text-[#141112] shadow-[0_20px_42px_-18px_rgba(74,8,23,0.3)]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#6B0F24]">
                        {wish.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5DDE0] px-2 py-0.5 text-[10px] font-medium text-[#6B0F24]">
                        <Check className="h-3 w-3" />
                        <span>Manifested</span>
                      </span>
                    </div>

                    <p className="my-auto font-serif text-xl font-semibold leading-snug text-[#141112] sm:text-2xl">
                      {wish.text}
                    </p>

                    <div className="flex items-center justify-between border-t border-[#6B0F24]/15 pt-2.5">
                      <span className="font-hand text-lg text-[#6B0F24]">{wish.sticker}</span>
                      <span className="text-[11px] text-[#C9A45C]">✦</span>
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
