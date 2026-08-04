import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function OpeningMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 24 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section
      ref={sectionRef}
      className="editorial-ambient bg-[#0a0f12] text-white"
      aria-labelledby="opening-title"
    >
      <div className="mx-auto min-h-[calc(100svh-3.5rem)] max-w-[1440px] border-x border-white/10 px-4 py-5 sm:px-8 lg:px-12 lg:py-7">
        <header className="flex items-center justify-between border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-400">
          <span className="text-brand-accent">Kagama Digitama</span>
          <span>Digital &amp; Inovasi / Yogyakarta</span>
        </header>

        <div className="relative mt-5 min-h-[calc(100svh-12rem)] overflow-hidden border border-white/15 bg-[#17252b]">
          <motion.div
            className="absolute inset-[-4%] will-change-transform"
            style={reducedMotion ? undefined : { y: imageY, scale: imageScale }}
          >
            <EditorialPhoto
              className="h-full"
              frameClassName="h-full"
              imageClassName="opacity-55 grayscale-0"
              src={homeImages.gathering}
              alt="Orang-orang berkumpul dan berdiskusi dalam sebuah ruang kerja"
              caption=""
              loading="eager"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,15,18,0.9)_0%,rgba(8,15,18,0.5)_48%,rgba(8,15,18,0.2)_100%)]" />
          <div className="editorial-grid pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative z-10 flex min-h-[calc(100svh-12rem)] flex-col justify-between p-6 sm:p-10 lg:p-14">
            <div className="flex items-start justify-between gap-8 font-heading text-[10px] uppercase tracking-[0.18em] text-white/65">
              <span>01 / Opening scene</span>
              <span className="flex items-center gap-2 text-right">
                <motion.span
                  className="size-1.5 rounded-full bg-brand-accent"
                  animate={reducedMotion ? undefined : { opacity: [1, 0.3, 1] }}
                  transition={
                    reducedMotion
                      ? undefined
                      : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                  aria-hidden="true"
                />
                Live from the room
              </span>
            </div>

            <motion.div
              initial={reveal}
              animate={visible}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              <motion.h1
                id="opening-title"
                className="max-w-5xl font-heading text-[clamp(3.8rem,9.4vw,9.5rem)] font-semibold leading-[0.86] tracking-[-0.075em]"
                initial={reveal}
                animate={visible}
                transition={{ delay: 0.1, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              >
                KAGAMA <span className="text-brand-accent">BERTEMU.</span>
                <br />
                <span className="text-white/55">DIGITAL BERGERAK.</span>
              </motion.h1>
              <p className="mt-7 max-w-sm font-body text-sm leading-7 text-white/75 sm:text-base">
                Ruang tempat orang datang membawa pertanyaan, lalu pulang membawa kemungkinan.
              </p>
            </motion.div>

            <div className="grid gap-5 border-t border-white/25 pt-4 font-heading text-[10px] uppercase tracking-[0.16em] text-white/60 sm:grid-cols-3 sm:items-end">
              <span>Alumni / Praktisi / Akademisi</span>
              <span>Yogyakarta / Indonesia</span>
              <Link
                className="inline-flex min-h-11 items-center gap-2 text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60 sm:justify-self-end"
                to="#recognition"
              >
                Enter the room <ArrowDown size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500">
          <span>Scroll to explore</span>
          <Link
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
            to="/komunitas"
          >
            Meet the community <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
