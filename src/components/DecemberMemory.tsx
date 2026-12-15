import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Clapperboard, Sparkles, Camera, VolumeX } from 'lucide-react';
import { DECEMBER_TIMELINE, DecemberFrame } from '../data/content';

function FrameArtwork({ type }: { type: DecemberFrame['doodleType'] }) {
  switch (type) {
    case 'ticket':
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CA8C]/45 bg-[#6B0F24]/50">
            <Camera className="h-5 w-5 text-[#E5CA8C]" />
          </div>
          <span className="font-hand text-lg text-[#F5DDE0]">
            no camera needed — just the moment
          </span>
        </div>
      );
    case 'cinema':
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CA8C]/45 bg-[#6B0F24]/50">
            <Clapperboard className="h-5 w-5 text-[#E5CA8C]" />
          </div>
          <span className="font-hand text-lg text-[#F5DDE0]">
            dim cinema lights &amp; effortless company
          </span>
        </div>
      );
    case 'laughter':
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CA8C]/45 bg-[#6B0F24]/50">
            <Sparkles className="h-5 w-5 text-[#E5CA8C]" />
          </div>
          <span className="font-hand text-lg text-[#F5DDE0]">
            way too many laughs per minute
          </span>
        </div>
      );
    case 'silence':
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CA8C]/45 bg-[#6B0F24]/50">
            <VolumeX className="h-5 w-5 text-[#E5CA8C]" />
          </div>
          <span className="font-hand text-lg text-[#F5DDE0]">
            the rarest kind of comfortable quiet
          </span>
        </div>
      );
  }
}

export function DecemberMemory() {
  const [activeFrameId, setActiveFrameId] = useState<string>(DECEMBER_TIMELINE[0].id);

  return (
    <section
      id="december"
      className="relative overflow-hidden bg-gradient-to-b from-[#141112] via-[#240B12] to-[#141112] py-20 text-[#FAF5EF] sm:py-28"
    >
      {/* Warm projector light cone effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#C9A45C]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#E5CA8C] uppercase">
            <Film className="h-3.5 w-3.5" />
            <span>CHAPTER 03 • 35MM MEMORY REEL</span>
          </span>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
            ONE RANDOM DECEMBER,{' '}
            <span className="italic text-[#F5DDE0]">ONE PRETTY GOOD MEMORY.</span>
          </h2>
          <p className="mt-2 font-hand text-xl text-[#C88A94] sm:text-2xl">
            (we didn&apos;t take photos that day, so here&apos;s the film roll from memory)
          </p>
        </motion.div>

        {/* Cinematic 35mm Film Strip Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-md border border-[#FAF5EF]/15 bg-[#0D0A0B] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
        >
          {/* Top Film Sprocket Strip */}
          <div className="flex items-center justify-between border-b border-[#FAF5EF]/10 px-4 py-2 text-[9px] font-mono tracking-[0.25em] text-[#E5CA8C]/65 uppercase">
            <span>BAGHU-COLOR 400 // DECEMBER REEL</span>
            <span className="hidden sm:inline">4 FRAMES EXPOSED • MEMORY ARCHIVE</span>
          </div>
          <div className="film-perforations h-4 w-full opacity-70 my-1.5" aria-hidden="true" />

          {/* 4 Film Frames Grid */}
          <div className="grid grid-cols-1 gap-4 px-4 py-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:px-6">
            {DECEMBER_TIMELINE.map((frame, idx) => {
              const isSelected = activeFrameId === frame.id;
              return (
                <motion.button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveFrameId(frame.id)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  data-cursor="SCENE"
                  className={`group flex flex-col overflow-hidden rounded-xs border text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C9A45C] bg-[#1E1417] shadow-[0_0_30px_-10px_rgba(201,164,92,0.45)]'
                      : 'border-[#FAF5EF]/15 bg-[#161113] hover:border-[#C88A94]/60'
                  }`}
                >
                  {/* Film Frame Header */}
                  <div className="flex items-center justify-between border-b border-[#FAF5EF]/10 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-[#E5CA8C]">
                    <span>{frame.frameNumber}</span>
                    <span className="text-[#FAF5EF]/50">{frame.label}</span>
                  </div>

                  {/* Artistic Film Placeholder Window */}
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B1219] via-[#1B1215] to-[#110D0E] p-4">
                    {/* Subtle film frame crop marks */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2.5 border border-dashed border-[#E5CA8C]/25"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-2 font-mono text-[9px] tracking-widest text-[#FAF5EF]/35"
                    >
                      FRAME #{idx + 1} • ARCHIVE
                    </span>
                    <FrameArtwork type={frame.doodleType} />
                  </div>

                  {/* Frame Narrative */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#FAF5EF] group-hover:text-[#F5DDE0]">
                        {frame.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#FAF5EF]/75 sm:text-sm">
                        {frame.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom Film Sprocket Strip */}
          <div className="film-perforations h-4 w-full opacity-70 my-1.5" aria-hidden="true" />
          <div className="flex items-center justify-between border-t border-[#FAF5EF]/10 px-4 py-2 text-[9px] font-mono tracking-[0.25em] text-[#FAF5EF]/45 uppercase">
            <span>▶ END OF REEL</span>
            <span>TO BE CONTINUED ON VIDEO CALLS</span>
          </div>
        </motion.div>

        {/* Exact Required Caption */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-10 max-w-3xl rounded-sm border border-[#C9A45C]/30 bg-[#FAF5EF]/5 px-6 py-6 text-center backdrop-blur-xs sm:px-10"
        >
          <p className="font-editorial text-xl italic leading-relaxed text-[#FAF5EF]/95 sm:text-2xl">
            &ldquo;Not every good memory needs a grand plan. Sometimes it&apos;s just meeting
            someone, watching a movie, laughing a little too much, and having a pretty great
            day.&rdquo;
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
