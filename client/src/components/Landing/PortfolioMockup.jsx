import { motion, useReducedMotion } from 'framer-motion';

/**
 * The signature visual for the landing page.
 * A "browser window" showing a live, published portfolio (with a real-looking
 * yourname.folio/username URL bar) with two supporting cards fanned behind it —
 * standing in for the Projects / Skills sections a user builds inside the app.
 * Everything here is decorative markup, not real data.
 */
export default function PortfolioMockup() {
  const reduceMotion = useReducedMotion();

  const float = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -10, 0] },
          transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <div className="relative w-full max-w-[560px] mx-auto select-none" aria-hidden="true">
      {/* Back card: Skills */}
      <motion.div
        {...float(0.4)}
        className="absolute -right-4 top-10 w-[78%] rotate-6 rounded-2xl border border-white/[0.06] bg-surface/80 backdrop-blur-sm p-5 shadow-2xl shadow-black/40"
      >
        <p className="font-mono text-[11px] tracking-wide text-muted mb-3">SKILLS</p>
        <div className="space-y-3">
          {['React', 'Product Design', 'TypeScript'].map((skill) => (
            <div key={skill}>
              <div className="flex justify-between text-xs text-paper/80 mb-1">
                <span>{skill}</span>
              </div>
              <div className="h-1 rounded-full bg-white/[0.06]">
                <div className="h-1 rounded-full bg-signal/70" style={{ width: '78%' }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Back card: Experience */}
      <motion.div
        {...float(0.9)}
        className="absolute -left-6 top-24 w-[65%] -rotate-6 rounded-2xl border border-white/[0.06] bg-surface/80 backdrop-blur-sm p-5 shadow-2xl shadow-black/40"
      >
        <p className="font-mono text-[11px] tracking-wide text-muted mb-3">EXPERIENCE</p>
        <div className="space-y-2.5">
          <div className="h-2 w-4/5 rounded bg-white/10" />
          <div className="h-2 w-3/5 rounded bg-white/10" />
          <div className="h-2 w-2/3 rounded bg-white/[0.06]" />
        </div>
      </motion.div>

      {/* Main browser window */}
      <motion.div
        {...float(0)}
        className="relative rounded-2xl border border-white/[0.08] bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-surface2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="ml-3 flex-1 flex items-center gap-2 rounded-md bg-ink/60 border border-white/[0.06] px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-live animate-pulse" />
            <span className="font-mono text-[12px] text-muted truncate">yourportfolio.io/anshuman</span>
          </div>
        </div>

        {/* Page content */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-signal/60 to-signal/20 border border-white/10" />
            <div>
              <div className="h-2.5 w-28 rounded bg-paper/80 mb-1.5" />
              <div className="h-2 w-20 rounded bg-white/10" />
            </div>
            <span className="ml-auto text-[10px] font-mono tracking-wide text-live border border-live/30 bg-live/10 rounded-full px-2 py-1">
              LIVE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-ink/40 p-4">
              <div className="h-16 rounded-lg bg-white/[0.05] mb-3" />
              <div className="h-2 w-3/4 rounded bg-white/10 mb-1.5" />
              <div className="h-2 w-1/2 rounded bg-white/[0.06]" />
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-ink/40 p-4">
              <div className="h-16 rounded-lg bg-white/[0.05] mb-3" />
              <div className="h-2 w-2/3 rounded bg-white/10 mb-1.5" />
              <div className="h-2 w-1/3 rounded bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
