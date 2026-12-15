import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { SECTIONS_META } from '../data/content';

interface TopBarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  activeSection: string;
}

export function TopBar({ isPlaying, onToggleMusic, activeSection }: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [percent, setPercent] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))));
      setScrolled(latest > 0.03);
    });
  }, [scrollYProgress]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Continuous exploration progress bar */}
      <div className="h-[3px] w-full bg-[#141112]/10">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#6B0F24] via-[#C9A45C] to-[#8C1630]"
          style={{ scaleX }}
        />
      </div>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled
            ? 'mt-1.5 rounded-full border border-[#6B0F24]/12 bg-[#FAF5EF]/88 shadow-[0_10px_30px_-14px_rgba(20,17,18,0.22)] backdrop-blur-md sm:mx-6 lg:mx-auto'
            : 'bg-transparent'
        }`}
      >
        {/* Left Masthead Mark */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="group flex items-center gap-2 text-left"
          aria-label="Back to top"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C9A45C]/60 bg-[#4A0817] font-serif text-xs italic text-[#FAF5EF] transition-transform duration-300 group-hover:scale-105">
            MB
          </span>
          <div className="hidden leading-tight xs:block sm:block">
            <p className="font-serif text-xs font-semibold tracking-[0.16em] text-[#141112] uppercase">
              Miss Baghu
            </p>
            <p className="text-[10px] tracking-[0.2em] text-[#6B0F24]/75 uppercase">
              Birthday Issue
            </p>
          </div>
        </button>

        {/* Desktop Chapter Dots */}
        <nav
          aria-label="Story chapters"
          className="hidden items-center gap-1 rounded-full border border-[#6B0F24]/10 bg-[#FAF5EF]/75 px-2 py-1 backdrop-blur-sm lg:flex"
        >
          {SECTIONS_META.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.12em] uppercase transition-all ${
                  isActive
                    ? 'bg-[#6B0F24] text-[#FAF5EF] shadow-xs'
                    : 'text-[#141112]/65 hover:text-[#6B0F24]'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Progress % + Sound Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 rounded-full border border-[#C9A45C]/40 bg-[#FAF5EF]/85 px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#4A0817] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-[#C9A45C]" />
            <span>{percent}%</span>
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            data-cursor={isPlaying ? 'MUTE' : 'PLAY'}
            aria-label={isPlaying ? 'Mute ambient music' : 'Play ambient music'}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide transition-all ${
              isPlaying
                ? 'border-[#C9A45C] bg-[#4A0817] text-[#FAF5EF] shadow-sm'
                : 'border-[#6B0F24]/20 bg-[#FAF5EF]/90 text-[#141112] hover:border-[#6B0F24]'
            }`}
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#E5CA8C]" />
                <span className="hidden sm:inline">Vibe On</span>
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span className="w-[2px] animate-[bounce_0.9s_infinite] rounded-full bg-[#E5CA8C] h-2.5" />
                  <span className="w-[2px] animate-[bounce_1.2s_infinite_0.2s] rounded-full bg-[#E5CA8C] h-3" />
                  <span className="w-[2px] animate-[bounce_0.8s_infinite_0.4s] rounded-full bg-[#E5CA8C] h-1.5" />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#6B0F24]" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
