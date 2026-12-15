import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { HERO_PHOTOS } from '../data/photos';

interface HeroSectionProps {
  onEnterWorld: () => void;
}

export function HeroSection({ onEnterWorld }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const leftPolaroidY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const rightPolaroidY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FAF5EF] via-[#F7EAEB] to-[#F3E5E7] pt-16 pb-10 sm:pt-20 sm:pb-14"
    >
      {/* Floating paper & watercolour atmospheric washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C88A94]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#6B0F24]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#C9A45C]/15 blur-3xl"
      />

      {/* Moving hand-drawn SVG doodles */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute right-6 top-24 hidden h-20 w-20 text-[#C9A45C]/65 md:block lg:right-16"
        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M60 10 L66 46 L102 52 L66 58 L60 94 L54 58 L18 52 L54 46 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Top Editorial Magazine Masthead Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-2 border-y border-[#141112]/15 py-2.5 text-[10px] font-medium tracking-[0.22em] text-[#4A0817] uppercase sm:text-xs"
        >
          <span>THE BIRTHDAY EDITION • VOL. 01</span>
          <span className="hidden font-serif italic tracking-[0.14em] text-[#6B0F24] sm:inline">
            Exclusive Print For Sampada
          </span>
          <span>MISS BAGHU ARCHIVE</span>
        </motion.div>
      </div>

      {/* Main Magazine Cover Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-10">
        {/* Left / Typography Editorial Column */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-[#FAF5EF]/80 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#6B0F24] uppercase shadow-xs backdrop-blur-xs sm:text-[11px] sm:tracking-[0.2em]"
          >
            <Sparkles className="h-3 w-3 shrink-0 text-[#C9A45C]" />
            <span>Limited Edition • December &amp; Beyond</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="max-w-xl font-editorial text-lg font-medium italic tracking-wide text-[#4A0817]/90 sm:text-xl md:text-2xl"
          >
            &ldquo;THE WORLD GOT A LITTLE MORE INTERESTING THE DAY YOU WERE BORN.&rdquo;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 font-serif text-4xl leading-[0.98] font-bold tracking-tight text-[#141112] sm:text-6xl xl:text-7xl"
          >
            HAPPY BIRTHDAY,{' '}
            <span className="relative inline-block italic text-[#6B0F24]">
              SAMPADA.
              {/* Hand-drawn underline SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 20"
                className="absolute -bottom-2 left-0 w-full text-[#C9A45C]"
              >
                <motion.path
                  d="M4 13 Q 130 2, 256 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-6 max-w-lg text-sm leading-relaxed text-[#221C1E]/85 sm:text-base md:text-lg"
          >
            aka <span className="font-semibold text-[#6B0F24]">Miss Baghu</span>. The artist, the
            baddie, the occasional troublemaker and undoubtedly the main character.
          </motion.p>

          {/* Handwritten doodle margin note */}
          <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            animate={{ opacity: 1, rotate: -3 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-4 flex items-center gap-2 font-hand text-xl text-[#6B0F24]/90 sm:text-2xl"
          >
            <span>↳ yes, this entire magazine is about you</span>
          </motion.div>

          {/* Animated Enter Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <motion.button
              type="button"
              onClick={onEnterWorld}
              data-cursor="ENTER"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden rounded-full border border-[#C9A45C]/70 bg-[#4A0817] px-7 py-4 text-xs font-semibold tracking-[0.2em] text-[#FAF5EF] uppercase shadow-[0_18px_35px_-12px_rgba(74,8,23,0.65)] transition-colors hover:bg-[#6B0F24] sm:px-8 sm:text-sm"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                <span>ENTER YOUR LITTLE WORLD ✨</span>
                <ArrowDown className="h-4 w-4 text-[#E5CA8C] transition-transform duration-300 group-hover:translate-y-1" />
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E5CA8C]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </motion.button>
          </motion.div>
        </div>

        {/* Right / Magazine Cover Photo Showcase */}
        <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] md:max-w-[430px]">
            {/* Left Floating Polaroid Peek */}
            <motion.div
              style={{ y: leftPolaroidY }}
              initial={{ opacity: 0, x: -24, rotate: -12 }}
              animate={{ opacity: 1, x: 0, rotate: -9 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="polaroid-shadow absolute -left-12 top-10 z-20 hidden w-28 rounded-xs bg-[#FAF5EF] p-1.5 pb-4 sm:block sm:w-32 lg:-left-20 lg:w-36"
            >
              <div className="washi-tape absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 -rotate-3" />
              <img
                src={HERO_PHOTOS.coverPeekLeft.src}
                alt={HERO_PHOTOS.coverPeekLeft.alt}
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-1.5 text-center font-hand text-sm leading-tight text-[#4A0817]">
                {HERO_PHOTOS.coverPeekLeft.note}
              </p>
            </motion.div>

            {/* Right Floating Polaroid Peek */}
            <motion.div
              style={{ y: rightPolaroidY }}
              initial={{ opacity: 0, x: 24, rotate: 12 }}
              animate={{ opacity: 1, x: 0, rotate: 8 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="polaroid-shadow absolute -right-10 bottom-20 z-20 hidden w-28 rounded-xs bg-[#FAF5EF] p-1.5 pb-4 sm:block sm:w-32 lg:-right-16 lg:w-36"
            >
              <div className="washi-tape absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 rotate-2" />
              <img
                src={HERO_PHOTOS.coverPeekRight.src}
                alt={HERO_PHOTOS.coverPeekRight.alt}
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-1.5 text-center font-hand text-sm leading-tight text-[#4A0817]">
                {HERO_PHOTOS.coverPeekRight.note}
              </p>
            </motion.div>

            {/* Centerpiece Magazine Cover Frame */}
            <motion.div
              style={{ y: mainPhotoY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-sm border border-[#C9A45C]/65 bg-[#141112] p-2.5 shadow-[0_30px_70px_-20px_rgba(74,8,23,0.48)] sm:p-3.5"
            >
              {/* Magazine Cover Header Overlay */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={HERO_PHOTOS.coverMain.src}
                  alt={HERO_PHOTOS.coverMain.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Rich cinematic gradient for cover typography */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141112]/80 via-transparent to-[#141112]/40"
                />

                {/* Magazine Masthead inside cover */}
                <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center pt-3 text-center">
                  <span className="font-serif text-2xl font-bold tracking-[0.26em] text-[#FAF5EF]/95 drop-shadow-md sm:text-3xl">
                    BAGHU
                  </span>
                  <span className="mt-0.5 text-[9px] font-semibold tracking-[0.34em] text-[#E5CA8C] uppercase">
                    THE COLLECTOR&apos;S BIRTHDAY COVER
                  </span>
                </div>

                {/* Editorial Cover Lines on bottom corners */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-[#FAF5EF]">
                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.2em] text-[#E5CA8C] uppercase">
                      INSIDE THIS ISSUE
                    </p>
                    <p className="font-serif text-sm italic leading-tight sm:text-base">
                      Art, Chaos &amp; Main Character Energy
                    </p>
                  </div>
                  <div className="rounded-xs border border-[#FAF5EF]/35 bg-[#141112]/55 px-2 py-1 text-right backdrop-blur-xs">
                    <p className="text-[8px] tracking-[0.2em] text-[#F5DDE0] uppercase">EDITION</p>
                    <p className="font-serif text-xs font-semibold text-[#E5CA8C]">100/100</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom subtle editorial scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="relative z-10 mx-auto flex items-center gap-3 text-[10px] font-medium tracking-[0.28em] text-[#6B0F24]/70 uppercase"
      >
        <span className="h-[1px] w-8 bg-[#6B0F24]/30" />
        <span>Scroll Through Her World</span>
        <span className="h-[1px] w-8 bg-[#6B0F24]/30" />
      </motion.div>
    </section>
  );
}
