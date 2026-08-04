import { motion, useReducedMotion } from 'framer-motion';
import { HeroCTA } from './HeroCTA';
import { HeroImage } from './HeroImage';

export function KagamaBertemu() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? undefined : { opacity: 0, y: 22 };
  const animate = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <article className="bg-surface-paper text-ink">
      <section className="relative overflow-hidden" aria-labelledby="kagama-bertemu-title">
        <div className="mx-auto grid max-w-wide grid-cols-4 gap-x-4 px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:pb-32 lg:pt-24">
          <div className="relative z-10 col-span-4 lg:col-span-7 lg:col-start-1">
            <motion.p
              className="flex items-center gap-3 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary"
              initial={initial}
              animate={animate}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
              Kagama Digitama / Digital &amp; Inovasi
            </motion.p>
            <motion.h1
              id="kagama-bertemu-title"
              className="mt-10 max-w-4xl font-display text-[clamp(4.4rem,11vw,9.25rem)] leading-[0.78] tracking-[0.015em] text-ink"
              initial={initial}
              animate={animate}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              KAGAMA
              <br />
              BERTEMU.
              <br />
              DIGITAL
              <br />
              <span className="text-brand-primary">BERGERAK.</span>
            </motion.h1>
            <motion.div
              className="mt-10 max-w-xl lg:ml-12"
              initial={initial}
              animate={animate}
              transition={{ delay: 0.25, duration: 0.6, ease: 'easeOut' }}
            >
              <p className="font-body text-lg leading-8 text-slate-600">
                Ruang tempat alumni, praktisi, akademisi, dan komunitas membangun masa depan digital
                bersama.
              </p>
              <HeroCTA />
            </motion.div>
          </div>
          <HeroImage />
          <motion.div
            className="col-span-4 mt-12 flex items-end justify-between border-t border-ink/15 pt-4 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 lg:col-span-3 lg:col-start-1 lg:row-start-2 lg:mt-14"
            initial={initial}
            animate={animate}
            transition={{ delay: 0.4, duration: 0.55, ease: 'easeOut' }}
          >
            <span>Community</span>
            <span>Yogyakarta</span>
            <span>2026</span>
          </motion.div>
        </div>
      </section>
    </article>
  );
}
