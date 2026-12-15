import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Paintbrush, Palette, Eraser, Sparkles } from 'lucide-react';
import { STUDIO_PALETTES, StudioPalette } from '../data/content';
import { ARTIST_PHOTO } from '../data/photos';

export function ArtistsCorner() {
  const [activePalette, setActivePalette] = useState<StudioPalette>(STUDIO_PALETTES[0]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [strokeCount, setStrokeCount] = useState(0);

  // Initialize crisp canvas with subtle starter brush hint
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
  }, []);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = getPointerPos(e);
    setStrokeCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !canvasRef.current || !lastPointRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const current = getPointerPos(e);
    const prev = lastPointRef.current;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = activePalette.swatch;
    ctx.globalAlpha = 0.78;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();

    // Soft outer watercolour halo
    ctx.strokeStyle = activePalette.swatch;
    ctx.globalAlpha = 0.16;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();

    lastPointRef.current = current;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  const textPrimary = activePalette.isDark ? 'text-[#FAF5EF]' : 'text-[#141112]';
  const textSecondary = activePalette.isDark ? 'text-[#FAF5EF]/80' : 'text-[#221C1E]/80';

  return (
    <section
      id="artist"
      style={{ backgroundColor: activePalette.bgHex }}
      className={`canvas-texture relative overflow-hidden py-20 transition-colors duration-700 sm:py-28 ${textPrimary}`}
    >
      {/* Animated Watercolour Splashes that morph with selected palette */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.07, 1],
          rotate: [0, 6, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: activePalette.splashOne }}
        className="pointer-events-none absolute -top-24 -left-24 h-[26rem] w-[26rem] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] blur-3xl transition-colors duration-700"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.09, 1],
          rotate: [0, -8, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: activePalette.splashTwo }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-[60%_40%_45%_55%/45%_55%_45%_55%] blur-3xl transition-colors duration-700"
      />

      {/* Floating Paint Stroke SVG */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 260 60"
        className="pointer-events-none absolute right-10 top-14 hidden w-52 opacity-40 lg:block"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M10 38 Q 65 10, 125 32 T 245 22"
          fill="none"
          stroke={activePalette.accentHex}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.26em] uppercase"
              style={{ color: activePalette.accentHex }}
            >
              <Palette className="h-3.5 w-3.5" />
              <span>CHAPTER 04 • THE ARTIST&apos;S CORNER 🎨</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="font-serif text-3xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              MADE OF COLOURS, CHAOS &amp; A LITTLE BIT OF{' '}
              <span className="italic" style={{ color: activePalette.accentHex }}>
                MAGIC.
              </span>
            </motion.h2>
          </div>

          {/* Paintbrush Illustration Badge */}
          <div
            className={`inline-flex items-center gap-3 self-start rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-xs ${
              activePalette.isDark
                ? 'border-[#E5CA8C]/35 bg-[#FAF5EF]/10 text-[#FAF5EF]'
                : 'border-[#6B0F24]/20 bg-[#FAF5EF]/80 text-[#4A0817]'
            }`}
          >
            <Paintbrush className="h-4 w-4 text-[#C9A45C]" />
            <span>Studio Mood: {activePalette.name}</span>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Palette Selector + Main Artist Copy + Official Request Note */}
          <div className="space-y-8 lg:col-span-6">
            {/* Interactive Colour Palette */}
            <div
              className={`rounded-sm border p-5 backdrop-blur-sm transition-colors duration-500 sm:p-6 ${
                activePalette.isDark
                  ? 'border-[#FAF5EF]/15 bg-[#FAF5EF]/8'
                  : 'border-[#6B0F24]/15 bg-[#FAF5EF]/85 shadow-sm'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p
                    className="text-[11px] font-semibold tracking-[0.22em] uppercase"
                    style={{ color: activePalette.accentHex }}
                  >
                    INTERACTIVE STUDIO PALETTE
                  </p>
                  <p className={`mt-0.5 text-xs ${textSecondary}`}>
                    Tap a paint swatch to change the studio canvas &amp; brush ink
                  </p>
                </div>
                <Sparkles className="h-4 w-4 text-[#C9A45C]" />
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                {STUDIO_PALETTES.map((palette) => {
                  const isActive = palette.id === activePalette.id;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => setActivePalette(palette)}
                      data-cursor="PAINT"
                      aria-label={`Select ${palette.name} colour`}
                      className={`group flex items-center gap-2.5 rounded-full border px-3 py-2 text-xs font-medium transition-all ${
                        isActive
                          ? 'scale-105 border-[#C9A45C] bg-[#141112] text-[#FAF5EF] shadow-md'
                          : activePalette.isDark
                            ? 'border-[#FAF5EF]/20 bg-[#FAF5EF]/10 text-[#FAF5EF] hover:border-[#E5CA8C]'
                            : 'border-[#141112]/12 bg-white/80 text-[#141112] hover:border-[#6B0F24]'
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-full border border-white/60 shadow-inner transition-transform group-hover:scale-110"
                        style={{ backgroundColor: palette.swatch }}
                      />
                      <span>{palette.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 font-hand text-xl" style={{ color: activePalette.accentHex }}>
                ↳ {activePalette.subtitle}
              </p>
            </div>

            {/* Artist Tribute Text */}
            <div className="space-y-4">
              <p className="font-editorial text-2xl leading-relaxed italic sm:text-3xl">
                &ldquo;You have this beautiful way of turning blank canvases into something
                meaningful. I hope life gives you endless reasons to keep creating, experimenting,
                and making art that feels like YOU.&rdquo;
              </p>
            </div>

            {/* Sketchbook Sticky Note: Official Request */}
            <motion.div
              whileHover={{ rotate: 0, y: -3 }}
              className="paper-texture relative -rotate-1 rounded-xs border border-[#C9A45C]/50 p-6 text-[#141112] shadow-[0_18px_36px_-15px_rgba(20,17,18,0.28)]"
            >
              <div
                aria-hidden="true"
                className="washi-tape absolute -top-2.5 right-8 h-5 w-20 rotate-3"
              />
              <p className="text-[10px] font-bold tracking-[0.24em] text-[#6B0F24] uppercase">
                SKETCHBOOK MEMO • STAMPED
              </p>
              <p className="mt-2 font-hand text-2xl leading-snug font-semibold text-[#4A0817] sm:text-3xl">
                Official request: Keep making art. The world needs more of your creations. And
                yes, this is a very serious request.
              </p>
              <div className="mt-3 flex items-center justify-end gap-1.5 text-xs font-medium text-[#6B0F24]/70">
                <span>Signed, Management</span>
                <span>🎨✨</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Her Studio Wall Photo + Mini Interactive Paint Canvas */}
          <div className="space-y-6 lg:col-span-6">
            {/* Her actual photo in front of her painted wall */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="polaroid-shadow relative mx-auto max-w-md rotate-1 rounded-xs bg-[#FAF5EF] p-3 pb-5 text-[#141112]"
            >
              <div
                aria-hidden="true"
                className="washi-tape absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2"
              />
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#EED1D6]/40">
                <img
                  src={ARTIST_PHOTO.src}
                  alt={ARTIST_PHOTO.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 font-hand text-xl text-[#4A0817]">{ARTIST_PHOTO.caption}</p>
            </motion.div>

            {/* Interactive Mini Easel Sketchpad */}
            <div className="mx-auto max-w-md rounded-sm border border-[#C9A45C]/50 bg-[#FAF5EF] p-4 text-[#141112] shadow-lg">
              <div className="mb-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B0F24] uppercase">
                    MINI CANVAS • TRY A BRUSHSTROKE
                  </p>
                  <p className="text-xs text-[#221C1E]/70">
                    Draw with your finger or mouse using{' '}
                    <span className="font-semibold" style={{ color: activePalette.swatch }}>
                      {activePalette.name}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1 rounded-full border border-[#6B0F24]/20 px-2.5 py-1 text-[11px] font-medium text-[#6B0F24] hover:bg-[#6B0F24] hover:text-[#FAF5EF]"
                >
                  <Eraser className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              </div>

              <div className="paper-texture relative h-44 w-full overflow-hidden rounded-xs border border-dashed border-[#6B0F24]/25">
                {strokeCount === 0 && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="font-hand text-xl text-[#6B0F24]/45">
                      paint something chaotic here ✎
                    </span>
                  </div>
                )}
                <canvas
                  ref={canvasRef}
                  data-cursor="PAINT"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="h-full w-full touch-none cursor-crosshair"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
