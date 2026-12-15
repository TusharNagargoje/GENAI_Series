import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Unlock, Sparkles, RefreshCw } from 'lucide-react';
import { CHARACTER_DESCRIPTION, CHARACTER_STATS } from '../data/content';
import { PROFILE_PHOTO } from '../data/photos';

export function CharacterProfile() {
  const [unlocked, setUnlocked] = useState(false);
  const [altPortrait, setAltPortrait] = useState(false);

  const portraitSrc = altPortrait ? PROFILE_PHOTO.fallbackSrc : PROFILE_PHOTO.src;

  return (
    <section
      id="profile"
      className="relative overflow-hidden bg-gradient-to-b from-[#1A1013] via-[#2B0913] to-[#141112] py-20 text-[#FAF5EF] sm:py-28"
    >
      {/* Subtle metallic gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A45C]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#E5CA8C] uppercase">
            <Shield className="h-3.5 w-3.5" />
            <span>CHAPTER 05 • COLLECTOR&apos;S EDITION DOSSIER</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
            THE MISS BAGHU <span className="italic text-[#F5DDE0]">CHARACTER PROFILE.</span>
          </h2>
          <p className="mt-2 font-hand text-xl text-[#C88A94] sm:text-2xl">
            (rare pull — do not attempt to nerf)
          </p>
        </motion.div>

        {/* Premium Video Game Character Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-md border border-[#C9A45C]/55 bg-gradient-to-br from-[#23161A]/95 via-[#181214]/98 to-[#2D0A15]/95 p-5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] sm:p-8 lg:p-10"
        >
          {/* Decorative Gold Corner Brackets */}
          <div aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-[#E5CA8C]/65" />
          <div aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-[#E5CA8C]/65" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[#E5CA8C]/65" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#E5CA8C]/65" />

          {/* Top Card Status Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF5EF]/12 pb-4">
            <div className="flex items-center gap-3">
              <span className="rounded-xs bg-gradient-to-r from-[#C9A45C] to-[#E5CA8C] px-2.5 py-1 text-[11px] font-bold tracking-[0.2em] text-[#141112] uppercase">
                RANK S+
              </span>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-wide text-[#FAF5EF] sm:text-2xl">
                  SAMPADA // MISS BAGHU
                </h3>
                <p className="text-xs tracking-[0.16em] text-[#E5CA8C]/85 uppercase">
                  Class: Artist • Baddie • Certified Main Character
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#FAF5EF]/15 bg-[#141112]/70 px-3 py-1.5 text-[11px] font-mono text-[#F5DDE0]">
              <Sparkles className="h-3.5 w-3.5 text-[#E5CA8C]" />
              <span>STATUS: ICONIC</span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Character Portrait Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[300px] overflow-hidden rounded-sm border border-[#C9A45C]/50 bg-[#141112] p-2 shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={portraitSrc}
                    alt={PROFILE_PHOTO.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-all duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141112]/80 via-transparent to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setAltPortrait((prev) => !prev)}
                    className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5CA8C]/50 bg-[#141112]/80 px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#FAF5EF] backdrop-blur-xs transition-colors hover:bg-[#6B0F24]"
                  >
                    <RefreshCw className="h-3 w-3 text-[#E5CA8C]" />
                    <span>Switch Skin</span>
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between px-1 text-[10px] font-mono tracking-[0.18em] text-[#E5CA8C]/80 uppercase">
                  <span>ID: MB-001</span>
                  <span>NO WEAKNESSES FOUND</span>
                </div>
              </div>
            </div>

            {/* Stats & Unlockable Lore */}
            <div className="space-y-4 lg:col-span-7">
              {CHARACTER_STATS.map((stat, idx) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium tracking-wide text-[#FAF5EF]/90">
                      {stat.label}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        stat.highlight ? 'text-[#E5CA8C]' : 'text-[#F5DDE0]'
                      }`}
                    >
                      {stat.value}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#FAF5EF]/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.fillPercent}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.9, delay: idx * 0.08, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        stat.highlight
                          ? 'bg-gradient-to-r from-[#8C1630] via-[#C9A45C] to-[#E5CA8C]'
                          : 'bg-gradient-to-r from-[#6B0F24] to-[#C88A94]'
                      }`}
                    />
                  </div>
                </div>
              ))}

              {/* Unlock Button + Lore Reveal */}
              <div className="pt-4">
                {!unlocked ? (
                  <motion.button
                    type="button"
                    onClick={() => setUnlocked(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-cursor="UNLOCK"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-[#E5CA8C]/70 bg-gradient-to-r from-[#6B0F24] to-[#4A0817] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FAF5EF] uppercase shadow-lg transition-all hover:from-[#8C1630] hover:to-[#6B0F24] sm:w-auto"
                  >
                    <Lock className="h-4 w-4 text-[#E5CA8C]" />
                    <span>UNLOCK CHARACTER DESCRIPTION</span>
                  </motion.button>
                ) : (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45 }}
                      className="rounded-sm border border-[#C9A45C]/55 bg-[#141112]/80 p-5 shadow-inner"
                    >
                      <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#E5CA8C] uppercase">
                        <Unlock className="h-3.5 w-3.5" />
                        <span>CHARACTER LORE UNLOCKED</span>
                      </div>
                      <p className="font-editorial text-lg leading-relaxed italic text-[#FAF5EF]/95 sm:text-xl">
                        &ldquo;{CHARACTER_DESCRIPTION}&rdquo;
                      </p>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
