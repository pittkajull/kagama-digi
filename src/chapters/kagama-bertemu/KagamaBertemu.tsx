import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const documentaryImage =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=88';

function Caption() {
  return (
    <figcaption className="mt-4 flex max-w-md flex-wrap gap-x-3 gap-y-1 font-body text-[11px] leading-5 text-slate-500">
      <span>Kagama Digitama</span>
      <span aria-hidden="true">/</span>
      <span>Digital &amp; Inovasi</span>
      <span aria-hidden="true">/</span>
      <span>Yogyakarta</span>
    </figcaption>
  );
}

export function KagamaBertemu() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 20 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <article className="bg-surface-paper text-ink">
      <section
        className="relative min-h-[calc(100svh-3.5rem)] overflow-hidden"
        aria-labelledby="kagama-bertemu-title"
      >
        <div className="relative mx-auto min-h-[calc(100svh-3.5rem)] max-w-wide px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-16 lg:pb-8 lg:pt-10">
          <motion.p
            className="flex items-center gap-3 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary"
            initial={reveal}
            animate={visible}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
            Kagama Digitama / 01
          </motion.p>

          <div className="relative z-20 lg:ml-[8.333%] lg:pt-[15vh]">
            <motion.h1
              id="kagama-bertemu-title"
              className="max-w-[12ch] font-display text-[clamp(4.75rem,8.2vw,8rem)] leading-[0.92] tracking-[0.012em]"
              initial={reveal}
              animate={visible}
              transition={{ delay: 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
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
              className="mt-12 max-w-lg lg:ml-[8.333%]"
              initial={reveal}
              animate={visible}
              transition={{ delay: 0.25, duration: 0.65, ease: 'easeOut' }}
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
          </div>

          <motion.figure
            className="relative z-10 mt-16 lg:absolute lg:right-0 lg:top-[23%] lg:mt-0 lg:w-[38%] lg:translate-x-8"
            initial={reducedMotion ? undefined : { opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
            animate={reducedMotion ? undefined : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ delay: 0.4, duration: 1.05, ease: 'easeOut' }}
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

          <motion.aside
            className="mt-12 flex max-w-md items-center justify-between border-t border-ink/15 pt-3 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 lg:absolute lg:bottom-8 lg:left-[8.333%] lg:mt-0 lg:w-[25%]"
            initial={reveal}
            animate={visible}
            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
            aria-label="Hero metadata"
          >
            <span>Community</span>
            <span>Yogyakarta</span>
            <span>2026</span>
          </motion.aside>
        </div>
      </section>
    </article>
  );
}
