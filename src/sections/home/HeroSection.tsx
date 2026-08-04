import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion
    ? undefined
    : { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

  return (
    <section className="overflow-hidden bg-surface-soft" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-wide items-center gap-14 px-5 py-16 sm:px-8 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-16 lg:py-24">
        <div className="relative z-10">
          <motion.p
            className="mb-7 flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary"
            initial={reveal?.hidden}
            animate={reveal?.visible}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="h-px w-10 bg-brand-primary" aria-hidden="true" />
            Komunitas Digital &amp; Inovasi
          </motion.p>
          <motion.h1
            id="hero-title"
            className="max-w-3xl font-display text-[clamp(4.5rem,17vw,9rem)] leading-[0.82] tracking-wide text-ink"
            initial={reveal?.hidden}
            animate={reveal?.visible}
            transition={{ delay: 0.08, duration: 0.65, ease: 'easeOut' }}
          >
            Knowledge
            <br />
            <span className="text-brand-primary">in motion.</span>
          </motion.h1>
          <motion.p
            className="mt-8 max-w-xl font-body text-lg leading-8 text-slate-600"
            initial={reveal?.hidden}
            animate={reveal?.visible}
            transition={{ delay: 0.18, duration: 0.55, ease: 'easeOut' }}
          >
            Kagama Digi mempertemukan alumni, pegiat digital, akademisi, dan stakeholder untuk
            membangun kolaborasi yang berkualitas, beretika, dan berdampak.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={reveal?.hidden}
            animate={reveal?.visible}
            transition={{ delay: 0.28, duration: 0.5, ease: 'easeOut' }}
          >
            <Button as="link" to="/komunitas">
              Jelajahi komunitas
            </Button>
            <Link
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 py-3 font-heading text-sm font-semibold text-ink transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
              to="/program"
            >
              Lihat program <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="relative min-h-[24rem] lg:min-h-[40rem]"
          initial={reveal?.hidden}
          animate={reveal?.visible}
          transition={{ delay: 0.22, duration: 0.8, ease: 'easeOut' }}
          role="img"
          aria-label="Visual editorial Kagama Digi tentang jejaring, pengetahuan, dan Yogyakarta"
        >
          <div
            className="absolute inset-x-5 top-0 bottom-8 rounded-[2rem] bg-brand-primary sm:inset-x-8"
            aria-hidden="true"
          />
          <div className="relative grid min-h-[24rem] overflow-hidden rounded-[2rem] border border-white/60 bg-ink p-6 shadow-soft sm:min-h-[30rem] lg:absolute lg:inset-0 lg:min-h-0 lg:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-brand-accent/30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full border border-brand-primary/70"
              aria-hidden="true"
            />
            <div className="flex items-start justify-between font-heading text-[10px] uppercase tracking-[0.2em] text-brand-accent">
              <span>Field note / 2026</span>
              <span>Yogyakarta</span>
            </div>
            <div className="relative self-center">
              <div
                className="absolute -left-4 top-3 h-px w-20 bg-brand-accent/60"
                aria-hidden="true"
              />
              <p className="font-display text-[clamp(6rem,20vw,10rem)] leading-[0.75] text-white">
                Digi
              </p>
              <p className="mt-4 max-w-[15rem] font-body text-sm leading-6 text-slate-300">
                Ruang untuk bertemu, belajar, dan mengubah ide menjadi gerak bersama.
              </p>
            </div>
            <div className="flex items-end justify-between font-body text-xs text-slate-400">
              <span>UGM · KAGAMA</span>
              <ArrowDownRight className="text-brand-accent" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
