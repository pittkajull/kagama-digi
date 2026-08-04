import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function GatheringMoments() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 28 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <>
      <section id="recognition" className="bg-ink text-white" aria-labelledby="recognition-title">
        <div className="mx-auto grid max-w-wide grid-cols-4 gap-x-4 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:py-40">
          <div className="col-span-4 lg:col-span-3 lg:col-start-1 lg:pt-1">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-accent">
              01 / Recognition
            </p>
            <p className="mt-14 max-w-[15rem] border-l border-brand-accent/40 pl-5 font-body text-sm leading-7 text-slate-400 lg:mt-20">
              Sebuah tempat tidak dimulai dari alamat. Ia dimulai ketika orang merasa bisa datang.
            </p>
            <div className="mt-16 hidden items-center gap-3 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 lg:flex">
              <span className="h-px w-8 bg-white/25" aria-hidden="true" />
              Yogyakarta / 01
            </div>
          </div>
          <div className="col-span-4 mt-14 lg:col-span-7 lg:col-start-5 lg:mt-0">
            <EditorialPhoto
              src={homeImages.gathering}
              alt="Orang-orang berdiskusi bersama di sekitar meja kerja"
              caption="Kagama Digitama / Digital & Inovasi / Yogyakarta"
              loading="eager"
            />
            <motion.h2
              id="recognition-title"
              className="mt-16 max-w-2xl font-body text-[clamp(2rem,4.2vw,4.25rem)] leading-[1.08] text-white"
              initial={reveal}
              whileInView={visible}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Di sini, seseorang selalu sedang membawa pertanyaan.
            </motion.h2>
          </div>
        </div>
      </section>

      <section id="gathering" className="bg-surface-soft" aria-labelledby="gathering-title">
        <div className="mx-auto grid max-w-wide gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:py-40">
          <div className="lg:col-span-4 lg:col-start-1">
            <div className="lg:sticky lg:top-24">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary">
                02 / Gathering
              </p>
              <h2
                id="gathering-title"
                className="mt-8 max-w-sm font-display text-7xl leading-[0.82] sm:text-8xl"
              >
                Orang
                <br />
                bertemu.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <p className="max-w-xl font-body text-[clamp(1.45rem,2.8vw,2.35rem)] leading-[1.35] text-ink">
              Kami mempertemukan akademisi, praktisi, influencer, masyarakat, dan stakeholder untuk
              mengerjakan pertanyaan yang sama.
            </p>
            <div className="mt-20 border-t border-ink/20">
              <div className="grid grid-cols-[3rem_1fr] gap-5 border-b border-ink/20 py-7">
                <span className="font-heading text-xs text-brand-primary">01</span>
                <p className="font-body text-sm leading-7 text-slate-600">
                  Konten yang membuka akses terhadap pengetahuan digital yang relevan dan kritis.
                </p>
              </div>
              <div className="grid grid-cols-[3rem_1fr] gap-5 border-b border-ink/20 py-7">
                <span className="font-heading text-xs text-brand-primary">02</span>
                <p className="font-body text-sm leading-7 text-slate-600">
                  Program yang memberi ruang untuk belajar, mencoba, dan bertumbuh bersama.
                </p>
              </div>
              <Link
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/komunitas"
              >
                Temui komunitas <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="flex min-h-[70svh] items-center border-y border-ink/10 bg-white"
        aria-labelledby="reflection-title"
      >
        <div className="mx-auto w-full max-w-reading px-5 py-32 text-center sm:px-8 sm:py-40">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary">
            03 / Reflection
          </p>
          <motion.blockquote
            id="reflection-title"
            className="mt-12 font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.8] tracking-[0.01em]"
            initial={reveal}
            whileInView={visible}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            DIGITAL
            <br />
            <span className="text-brand-primary">HARUS BERARTI.</span>
          </motion.blockquote>
          <p className="mx-auto mt-12 max-w-sm font-body text-sm leading-7 text-slate-500">
            Bukan hanya cepat. Bukan hanya baru. Tetapi berguna, beretika, dan terasa di luar ruang
            diskusi.
          </p>
        </div>
      </section>
    </>
  );
}
