import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function OpeningMoment() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 28 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      className="relative flex min-h-[calc(100svh-3.5rem)] items-end border-b border-ink/10"
      aria-labelledby="opening-title"
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-ink/10" />
      <div className="mx-auto grid w-full max-w-wide grid-cols-4 gap-x-4 px-5 pb-10 pt-20 sm:px-8 sm:pb-14 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:pb-12">
        <div className="col-span-4 lg:col-span-8 lg:col-start-2">
          <motion.p
            className="mb-8 flex items-center gap-3 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary"
            initial={reveal}
            animate={visible}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
            Kagama Digitama / Yogyakarta
          </motion.p>
          <motion.h1
            id="opening-title"
            className="max-w-5xl font-display text-[clamp(4.9rem,12vw,11rem)] leading-[0.82] tracking-[0.015em]"
            initial={reveal}
            animate={visible}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            KAGAMA
            <br />
            BERTEMU.
            <br />
            <span className="text-brand-primary">DIGITAL BERGERAK.</span>
          </motion.h1>
          <div className="mt-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between lg:ml-[16.667%]">
            <motion.p
              className="max-w-md font-body text-base leading-8 text-slate-600"
              initial={reveal}
              animate={visible}
              transition={{ delay: 0.26, duration: 0.65, ease: 'easeOut' }}
            >
              Ruang tempat alumni, praktisi, akademisi, dan komunitas membangun masa depan digital
              bersama.
            </motion.p>
            <motion.a
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
              href="#recognition"
              initial={reveal}
              animate={visible}
              transition={{ delay: 0.38, duration: 0.65, ease: 'easeOut' }}
            >
              Masuk ke ruang ini <ArrowDown size={15} aria-hidden="true" />
            </motion.a>
          </div>
        </div>
        <motion.div
          className="relative z-10 col-span-4 mt-16 lg:absolute lg:right-[8.333%] lg:top-[18%] lg:mt-0 lg:w-[25%]"
          initial={reveal}
          animate={visible}
          transition={{ delay: 0.34, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="absolute -bottom-5 -left-5 h-full w-full bg-brand-accent/60"
            aria-hidden="true"
          />
          <EditorialPhoto
            className="relative"
            src={homeImages.listening}
            alt="Sekelompok orang mendengarkan percakapan dalam sebuah pertemuan"
            caption="Listening / Sharing / Learning"
            frameClassName="aspect-[3/4]"
          />
        </motion.div>
      </div>
    </section>
  );
}
