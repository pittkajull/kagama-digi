import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const documentaryImage =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=88';

function Caption() {
  return (
    <figcaption className="mt-4 flex max-w-md flex-wrap gap-x-3 gap-y-1 font-body text-[11px] leading-5 text-slate-500">
      <span>Yogyakarta</span>
      <span aria-hidden="true">/</span>
      <span>Kagama Digitama</span>
      <span aria-hidden="true">/</span>
      <span>Digital &amp; Inovasi</span>
    </figcaption>
  );
}

export function KagamaBertemu() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 24 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <article className="bg-surface-paper text-ink">
      <section
        className="relative min-h-[calc(100svh-5rem)] overflow-hidden"
        aria-labelledby="kagama-bertemu-title"
      >
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-wide grid-cols-4 gap-x-4 px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:pb-10 lg:pt-12">
          <motion.p
            className="col-span-4 flex items-center gap-3 self-start font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary lg:col-span-3 lg:col-start-1"
            initial={reveal}
            animate={visible}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
            Kagama Digitama / 01
          </motion.p>

          <motion.h1
            id="kagama-bertemu-title"
            className="relative z-20 col-span-4 mt-16 max-w-[9ch] font-display text-[clamp(5rem,12vw,10.5rem)] leading-[0.76] tracking-[0.015em] lg:col-span-10 lg:col-start-1 lg:row-start-1 lg:mt-[18vh] lg:max-w-[9ch]"
            initial={reveal}
            animate={visible}
            transition={{ delay: 0.12, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            KAGAMA
            <br />
            BERTEMU.
            <br />
            DIGITAL
            <br />
            <span className="text-brand-primary">BERGERAK.</span>
          </motion.h1>

          <motion.figure
            className="relative z-10 col-span-4 mt-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-[27vh] lg:-mr-16"
            initial={reducedMotion ? undefined : { opacity: 0, clipPath: 'inset(14% 0 0 0)' }}
            animate={reducedMotion ? undefined : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ delay: 0.45, duration: 1.1, ease: 'easeOut' }}
          >
            <div className="editorial-photo overflow-hidden bg-slate-200">
              <img
                className="aspect-[4/5] w-full object-cover object-[58%_45%]"
                src={documentaryImage}
                alt="Sekelompok profesional berdiskusi bersama dalam sebuah ruang kerja"
                width="1600"
                height="2000"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <Caption />
          </motion.figure>

          <motion.div
            className="relative z-20 col-span-4 mt-10 max-w-xl lg:col-span-4 lg:col-start-2 lg:row-start-1 lg:mt-[67vh]"
            initial={reveal}
            animate={visible}
            transition={{ delay: 0.33, duration: 0.7, ease: 'easeOut' }}
          >
            <p className="font-body text-lg leading-8 text-slate-600">
              Ruang tempat alumni, praktisi, akademisi, dan komunitas membangun masa depan digital
              bersama.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
              <Link
                className="group inline-flex min-h-11 items-center gap-2 border-b border-brand-primary pb-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/komunitas"
              >
                Masuk ke Ruang Ini
                <ArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={16}
                  aria-hidden="true"
                />
              </Link>
              <Link
                className="group inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-ink transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/program"
              >
                Lihat Program
                <ArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="col-span-4 mt-12 flex items-end justify-between border-t border-ink/15 pt-3 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-[87vh]"
            initial={reveal}
            animate={visible}
            transition={{ delay: 0.58, duration: 0.6, ease: 'easeOut' }}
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
