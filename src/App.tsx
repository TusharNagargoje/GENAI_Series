import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SECTIONS_META } from './data/content';
import { ambientSoundtrack } from './utils/ambientMusic';
import { CustomCursor } from './components/CustomCursor';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { MainCharacterEra } from './components/MainCharacterEra';
import { BirthdayLetter } from './components/BirthdayLetter';
import { DecemberMemory } from './components/DecemberMemory';
import { ArtistsCorner } from './components/ArtistsCorner';
import { CharacterProfile } from './components/CharacterProfile';
import { UniverseWishes } from './components/UniverseWishes';
import { InteractiveSurprise } from './components/InteractiveSurprise';

export function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    );

    SECTIONS_META.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [replayCount]);

  useEffect(() => {
    return () => {
      ambientSoundtrack.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = ambientSoundtrack.toggle();
    setIsPlaying(playing);
  };

  const handleEnterWorld = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#6B0F24', '#C9A45C', '#F5DDE0'],
      });
    }
    const nextSection = document.getElementById('era');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleReplayMagic = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    window.setTimeout(() => {
      setReplayCount((c) => c + 1);
    }, 550);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#FAF5EF] text-[#141112]">
        {/* Desktop Custom Editorial Cursor */}
        <CustomCursor />

        {/* Subtle Animated Film Grain Overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-40"
        />

        {/* Floating Progress & Sound Top Bar */}
        <TopBar
          isPlaying={isPlaying}
          onToggleMusic={handleToggleMusic}
          activeSection={activeSection}
        />

        {/* Main Editorial Birthday Experience */}
        <main key={replayCount}>
          <HeroSection onEnterWorld={handleEnterWorld} />
          <MainCharacterEra />
          <BirthdayLetter />
          <DecemberMemory />
          <ArtistsCorner />
          <CharacterProfile />
          <UniverseWishes />
          <InteractiveSurprise onReplayMagic={handleReplayMagic} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
