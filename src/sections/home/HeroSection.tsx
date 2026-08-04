import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const network = [
  { number: '01', label: 'Alumni UGM' },
  { number: '02', label: 'Digital practitioners' },
  { number: '03', label: 'Academic voices' },
  { number: '04', label: 'Public communities' },
];

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? undefined : { opacity: 0, y: 24 };
  const animate = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section className="relative overflow-hidden bg-surface-soft" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-full w-px bg-brand-primary/10" />
        <div className="absolute left-0 top-[62%] h-px w-full bg-brand-primary/10" />
      </div>
      <div className="relative mx-auto grid max-w-wide items-center gap-16 px-5 py-20 sm:px-8 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-24">
        <div className="relative z-10 lg:col-span-7 lg:pr-12">
          <motion.p
            className="mb-9 flex items-center gap-3 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary"
            initial={initial}
            animate={animate}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
            Kagama Digi / Digital &amp; Inovasi
          </motion.p>
          <motion.h1
            id="hero-title"
            className="max-w-4xl font-display text-[clamp(4.6rem,11vw,9.5rem)] leading-[0.78] tracking-[0.015em] text-ink"
            initial={initial}
            animate={animate}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Digital
            <br />
            knowledge
            <br />
            <span className="text-brand-primary">moves us.</span>
          </motion.h1>
          <motion.div
            className="mt-10 grid max-w-xl gap-8 sm:grid-cols-[1fr_auto] sm:items-end"
            initial={initial}
            animate={animate}
            transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
          >
            <p className="max-w-md font-body text-base leading-8 text-slate-600 sm:text-lg">
              Komunitas profesional alumni UGM yang mempertemukan praktisi, akademisi, dan
              masyarakat untuk mengubah pengetahuan digital menjadi kolaborasi yang berdampak.
            </p>
            <div className="hidden pb-1 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:block">
              Yogyakarta
              <br />
              Indonesia
            </div>
          </motion.div>
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-5"
            initial={initial}
            animate={animate}
            transition={{ delay: 0.3, duration: 0.55, ease: 'easeOut' }}
          >
            <Button as="link" to="/komunitas">
              Masuk ke komunitas
            </Button>
            <Link
              className="group inline-flex min-h-12 items-center gap-3 font-heading text-sm font-semibold text-ink transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
              to="/program"
            >
              Lihat program
              <ArrowRight
                className="transition-transform group-hover:translate-x-1"
                size={17}
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="relative z-10 lg:col-span-5 lg:pl-8"
          initial={reducedMotion ? undefined : { opacity: 0, x: 28 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          role="img"
          aria-label="Indeks kolaborasi Kagama Digi: alumni, praktisi, akademisi, dan komunitas publik"
        >
          <div className="relative overflow-hidden rounded-[1.5rem] border border-ink/15 bg-ink p-6 text-white shadow-soft sm:p-8 lg:min-h-[34rem] lg:p-10">
            <div
              className="absolute right-0 top-0 h-40 w-40 rounded-bl-full border-b border-l border-brand-accent/30"
              aria-hidden="true"
            />
            <div className="flex items-start justify-between border-b border-white/15 pb-5 font-heading text-[10px] uppercase tracking-[0.18em] text-brand-accent">
              <span>Collaboration index</span>
              <span>01—04</span>
            </div>
            <div className="flex min-h-[21rem] flex-col justify-between py-8">
              <div>
                <p className="font-display text-[clamp(5.5rem,13vw,8rem)] leading-[0.72] text-white">
                  UGM
                </p>
                <p className="mt-6 max-w-[17rem] font-body text-sm leading-7 text-slate-300">
                  Satu jejaring. Banyak perspektif. Ruang yang sama untuk bergerak bersama.
                </p>
              </div>
              <div className="border-t border-white/15">
                {network.map((item) => (
                  <div
                    className="group flex items-center justify-between border-b border-white/15 py-3"
                    key={item.number}
                  >
                    <span className="font-heading text-[10px] text-brand-accent">
                      {item.number}
                    </span>
                    <span className="font-body text-sm text-slate-300 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                    <Plus
                      className="text-slate-500 transition-transform group-hover:rotate-90 group-hover:text-brand-accent"
                      size={16}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-5 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500">
              <span>Digital &amp; Inovasi</span>
              <span>2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
