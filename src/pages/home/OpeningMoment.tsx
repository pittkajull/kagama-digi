import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function OpeningMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section ref={sectionRef} className="bg-[#111a20] text-white" aria-labelledby="opening-title">
      <div className="mx-auto max-w-[1440px] px-3 py-3 sm:px-6 lg:px-10 lg:py-5">
        <header className="flex items-center justify-between border-b border-white/15 px-1 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/55 sm:px-2">
          <Link className="text-brand-accent transition-colors hover:text-white" to="/">
            Kagama Digitama
          </Link>
          <span>Digital &amp; Inovasi / Yogyakarta</span>
        </header>

        <div className="relative mt-3 overflow-hidden border border-white/15 bg-[#20343d]">
          <motion.div
            className="absolute inset-[-4%] will-change-transform"
            style={reducedMotion ? undefined : { y: imageY, scale: imageScale }}
          >
            <EditorialPhoto
              className="h-full"
              frameClassName="h-full"
              imageClassName="opacity-50 grayscale-0"
              src={homeImages.gathering}
              alt="Orang-orang berkumpul dan berdiskusi dalam sebuah ruang kerja"
              caption=""
              loading="eager"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,26,32,0.92),rgba(17,26,32,0.5)_45%,rgba(17,26,32,0.35))]" />
          <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative z-10 flex min-h-[calc(100svh-8.5rem)] flex-col justify-between p-5 sm:p-9 lg:p-14">
            <div className="flex items-start justify-between font-heading text-[10px] uppercase tracking-[0.18em] text-white/60">
              <span>01 / Opening</span>
              <span className="flex items-center gap-2">
                <motion.span
                  className="size-1.5 rounded-full bg-brand-accent"
                  animate={reducedMotion ? undefined : { opacity: [1, 0.25, 1] }}
                  transition={reducedMotion ? undefined : { duration: 1.8, repeat: Infinity }}
                  aria-hidden="true"
                />
                Live community / 2026
              </span>
            </div>

            <div className="relative">
              <span className="pointer-events-none absolute -top-16 left-0 hidden font-heading text-[clamp(4rem,13vw,12rem)] font-semibold leading-none tracking-[0.13em] text-white/[0.08] lg:block">
                KAGAMA
              </span>
              <motion.h1
                id="opening-title"
                className="max-w-6xl font-heading text-[clamp(3.4rem,8.8vw,9rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
                initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              >
                KAGAMA <span className="text-brand-accent">BERTEMU.</span>
                <br />
                <span className="text-white/65">DIGITAL BERGERAK.</span>
              </motion.h1>
            </div>

            <div className="grid gap-6 border-t border-white/25 pt-4 font-heading text-[10px] uppercase tracking-[0.16em] text-white/60 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <p className="max-w-xs font-body text-sm normal-case leading-6 tracking-normal text-white/75">
                Ruang tempat orang datang membawa pertanyaan, lalu pulang membawa kemungkinan.
              </p>
              <span>Alumni / Praktisi / Akademisi</span>
              <a
                className="inline-flex min-h-11 items-center gap-2 text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60 sm:justify-self-end"
                href="#recognition"
              >
                Enter the room <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-1 pt-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/35 sm:px-2">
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
