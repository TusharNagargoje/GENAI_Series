import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw, X, Sparkles } from 'lucide-react';
import { GALLERY_PHOTOS, PhotoItem } from '../data/photos';

export function MainCharacterEra() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const selectedPhoto: PhotoItem | null =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  const openPhoto = (idx: number) => {
    setSelectedIndex(idx);
    setIsFlipped(false);
  };

  const closePhoto = () => {
    setSelectedIndex(null);
    setIsFlipped(false);
  };

  const stepPhoto = (delta: number) => {
    if (selectedIndex === null) return;
    setIsFlipped(false);
    setSelectedIndex((selectedIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  return (
    <section
      id="era"
      className="relative overflow-hidden bg-[#141112] py-20 text-[#FAF5EF] sm:py-28"
    >
      {/* Subtle burgundy atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#6B0F24]/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-[#C9A45C]/15 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Magazine Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#FAF5EF]/15 pb-8 md:flex-row md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#E5CA8C] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>CHAPTER 01 • THE EDITORIAL SPREAD</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="font-serif text-3xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              THIS IS YOUR{' '}
              <span className="italic text-[#F5DDE0]">MAIN CHARACTER</span> ERA.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 }}
            className="max-w-sm"
          >
            <p className="text-sm leading-relaxed text-[#FAF5EF]/75">
              A private fashion editorial dedicated exclusively to Sampada. Tap any Polaroid to
              zoom in and read the note scribbled on the back.
            </p>
            <p className="mt-1.5 font-hand text-xl text-[#E5CA8C]">
              (spoiler: every single frame is iconic)
            </p>
          </motion.div>
        </div>

        {/* Asymmetric Editorial Collage Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {GALLERY_PHOTOS.map((photo, index) => {
            // Custom editorial spans for asymmetric magazine layout on desktop
            const colSpanClasses = [
              'lg:col-span-5',
              'lg:col-span-4 lg:mt-10',
              'lg:col-span-3',
              'lg:col-span-4 lg:-mt-4',
              'lg:col-span-4 lg:mt-6',
              'lg:col-span-4 lg:-mt-2',
              'lg:col-span-6 lg:col-start-4',
            ][index % 7];

            return (
              <motion.article
                key={photo.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
                className={`${colSpanClasses} group relative flex flex-col items-center`}
              >
                {/* Floating handwritten note on select cards */}
                <div
                  className={`mb-2 self-start font-hand text-lg text-[#C88A94] transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-xl ${
                    index % 2 === 1 ? 'self-end' : ''
                  }`}
                >
                  ✎ {photo.handwrittenNote}
                </div>

                <motion.button
                  type="button"
                  onClick={() => openPhoto(index)}
                  data-cursor="VIEW"
                  whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className={`polaroid-shadow relative w-full max-w-md cursor-pointer rounded-xs bg-[#FAF5EF] p-3 pb-6 text-left text-[#141112] transition-all duration-300 sm:p-3.5 sm:pb-7 ${photo.tiltClass}`}
                >
                  {/* Washi tape top */}
                  <div
                    aria-hidden="true"
                    className={`washi-tape absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 ${
                      index % 2 === 0 ? '-rotate-2' : 'rotate-3'
                    }`}
                  />

                  {/* Magazine Cutout Tag */}
                  <div className="mb-2 flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] text-[#6B0F24]/80 uppercase">
                    <span>{photo.tag}</span>
                    <span className="rounded-full border border-[#6B0F24]/25 px-2 py-0.5 text-[9px] text-[#6B0F24]">
                      TAP TO FLIP
                    </span>
                  </div>

                  {/* Photograph */}
                  <div className={`relative w-full overflow-hidden bg-[#EED1D6]/40 ${photo.aspectClass}`}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${photo.objectPosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141112]/18 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>

                  {/* Polaroid Caption */}
                  <div className="mt-3.5 flex items-start justify-between gap-3">
                    <p className="font-serif text-base font-medium italic leading-snug text-[#141112] sm:text-lg">
                      &ldquo;{photo.caption}&rdquo;
                    </p>
                  </div>
                </motion.button>
              </motion.article>
            );
          })}
        </div>

        {/* Magazine pull-quote strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mt-16 rounded-sm border border-[#C9A45C]/30 bg-[#221C1E]/85 px-6 py-6 text-center backdrop-blur-xs sm:px-10"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E5CA8C] uppercase">
            EDITOR&apos;S NOTE
          </p>
          <p className="mx-auto mt-2 max-w-2xl font-editorial text-xl italic text-[#FAF5EF]/90 sm:text-2xl">
            &ldquo;Not everyone gets their own limited-edition birthday spread — then again, not
            everyone is Miss Baghu.&rdquo;
          </p>
        </motion.div>
      </div>

      {/* Interactive Polaroid Inspector / Flip Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141112]/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md"
            >
              {/* Modal Controls */}
              <div className="mb-3 flex items-center justify-between text-[#FAF5EF]">
                <span className="text-xs font-medium tracking-[0.2em] text-[#E5CA8C] uppercase">
                  {selectedPhoto.tag}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="flex items-center gap-1.5 rounded-full border border-[#E5CA8C]/45 bg-[#4A0817] px-3 py-1.5 text-xs font-medium text-[#FAF5EF] transition-colors hover:bg-[#6B0F24]"
                  >
                    <RotateCw className="h-3.5 w-3.5 text-[#E5CA8C]" />
                    <span>{isFlipped ? 'View Photo' : 'Read Back Note'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closePhoto}
                    aria-label="Close photo"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF5EF]/25 bg-[#221C1E] text-[#FAF5EF] hover:border-[#E5CA8C]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 3D Flipping Polaroid */}
              <div className="perspective-1000">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="preserve-3d relative w-full cursor-pointer"
                >
                  {/* Front Side */}
                  <div className="backface-hidden rounded-xs bg-[#FAF5EF] p-4 pb-6 text-[#141112] shadow-2xl">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#F5DDE0]/40">
                      <img
                        src={selectedPhoto.src}
                        alt={selectedPhoto.alt}
                        className={`h-full w-full object-cover ${selectedPhoto.objectPosition ?? 'object-center'}`}
                      />
                    </div>
                    <p className="mt-4 font-serif text-lg italic text-[#141112]">
                      &ldquo;{selectedPhoto.caption}&rdquo;
                    </p>
                    <p className="mt-1 font-hand text-lg text-[#6B0F24]">
                      {selectedPhoto.handwrittenNote}
                    </p>
                  </div>

                  {/* Back Side (Handwritten Polaroid Note) */}
                  <div className="paper-texture backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-xs border border-[#C9A45C]/40 p-7 text-[#141112] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#6B0F24]/15 pb-3">
                      <span className="text-[11px] font-semibold tracking-[0.22em] text-[#6B0F24] uppercase">
                        BEHIND THE FRAME
                      </span>
                      <span className="font-serif text-xs italic text-[#C9A45C]">
                        Miss Baghu Issue
                      </span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="font-hand text-3xl leading-snug text-[#4A0817]">
                        &ldquo;{selectedPhoto.backNote}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#6B0F24]/15 pt-3 text-xs text-[#221C1E]/65">
                      <span>Tap card to flip back</span>
                      <span className="font-hand text-base text-[#6B0F24]">— signed ✨</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  className="flex items-center gap-1.5 rounded-full border border-[#FAF5EF]/20 bg-[#221C1E]/90 px-4 py-2 text-xs font-medium text-[#FAF5EF] hover:border-[#E5CA8C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <span className="text-xs tracking-[0.2em] text-[#FAF5EF]/60">
                  {(selectedIndex ?? 0) + 1} / {GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  className="flex items-center gap-1.5 rounded-full border border-[#FAF5EF]/20 bg-[#221C1E]/90 px-4 py-2 text-xs font-medium text-[#FAF5EF] hover:border-[#E5CA8C]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
