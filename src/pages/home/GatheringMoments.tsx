import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function GatheringMoments() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: 0, y: 24 };
  const visible = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <>
      <section
        id="recognition"
        className="bg-[#0a0f12] text-white"
        aria-labelledby="recognition-title"
      >
        <div className="mx-auto max-w-[1440px] border-x border-white/10 px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <header className="flex items-end justify-between gap-8 border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <span className="text-brand-accent">01 / Recognition</span>
            <span>Real people / Real questions</span>
          </header>

          <div className="relative mt-6 overflow-hidden border border-white/15 bg-[#1a2a31]">
            <EditorialPhoto
              frameClassName="aspect-[16/8]"
              imageClassName="grayscale-0 opacity-65"
              src={homeImages.gathering}
              alt="Orang-orang berdiskusi bersama di sekitar meja kerja"
              caption=""
              loading="eager"
            />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,15,18,0.9),rgba(8,15,18,0.08)_70%)]" />
            <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
            <div className="absolute left-5 right-5 top-5 flex justify-between font-heading text-[10px] uppercase tracking-[0.18em] text-white/70 sm:left-8 sm:right-8 sm:top-8">
              <span>Inside the room</span>
              <span>Frame 01 / 03</span>
            </div>
            <motion.h2
              id="recognition-title"
              className="absolute bottom-6 left-5 max-w-3xl font-heading text-[clamp(2rem,5vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.055em] text-white sm:bottom-10 sm:left-8"
              initial={reveal}
              whileInView={visible}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Di sini, seseorang selalu sedang membawa pertanyaan.
            </motion.h2>
          </div>

          <div className="mt-6 grid border-y border-white/15 lg:grid-cols-[0.8fr_1.2fr]">
            <p className="border-b border-white/15 py-7 font-body text-sm leading-7 text-slate-400 lg:border-b-0 lg:border-r lg:pr-10">
              Sebuah tempat tidak dimulai dari alamat. Ia dimulai ketika orang merasa bisa datang.
            </p>
            <div className="grid gap-5 py-7 font-heading text-[10px] uppercase tracking-[0.16em] text-slate-500 sm:grid-cols-3 lg:pl-10">
              <span>Kagama Digitama</span>
              <span>Digital &amp; Inovasi</span>
              <span>Yogyakarta / 2026</span>
            </div>
          </div>
        </div>
      </section>

      <section id="gathering" className="bg-[#16242a] text-white" aria-labelledby="gathering-title">
        <div className="mx-auto max-w-[1440px] border-x border-white/10 px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <header className="flex items-end justify-between gap-8 border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <span className="text-brand-accent">02 / Gathering</span>
            <span>Many backgrounds / One room</span>
          </header>

          <div className="grid gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <h2
                id="gathering-title"
                className="font-heading text-[clamp(4.5rem,9vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.08em]"
              >
                Orang
                <br />
                <span className="text-brand-accent">bertemu.</span>
              </h2>
              <p className="mt-10 max-w-xs font-body text-sm leading-7 text-slate-400">
                Akademisi, praktisi, influencer, masyarakat, dan stakeholder mengerjakan pertanyaan
                yang sama.
              </p>
            </div>
            <div className="self-end border-t border-white/25">
              <p className="max-w-2xl py-8 font-heading text-[clamp(1.5rem,3.2vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.045em] text-white/90">
                Konten membuka akses. Program memberi ruang. Kolaborasi membuatnya bergerak.
              </p>
              <div className="grid border-t border-white/15 sm:grid-cols-2">
                <p className="border-b border-white/15 py-6 font-body text-sm leading-7 text-slate-400 sm:border-b-0 sm:border-r sm:pr-8">
                  Pengetahuan digital yang relevan, kritis, dan dapat digunakan.
                </p>
                <p className="py-6 font-body text-sm leading-7 text-slate-400 sm:pl-8">
                  Ruang untuk belajar, mencoba, dan bertumbuh bersama.
                </p>
              </div>
              <Link
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-accent transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/komunitas"
              >
                Temui komunitas <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="editorial-grid relative min-h-32 border border-white/15 p-5 sm:p-7">
            <div className="flex h-full items-end justify-between gap-6 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500">
              <span>Connection is the medium</span>
              <span>02 / 07</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#070a0c] text-white" aria-labelledby="reflection-title">
        <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] items-center overflow-hidden border-x border-white/10 px-4 py-28 sm:px-8 lg:px-12 lg:py-36">
          <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />
          <span className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-heading text-[24vw] font-semibold leading-none tracking-[-0.1em] text-white/[0.035]">
            MEANING
          </span>
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-brand-accent">
              03 / Reflection
            </p>
            <motion.blockquote
              id="reflection-title"
              className="mt-12 font-heading text-[clamp(3.5rem,9vw,9rem)] font-medium leading-[0.84] tracking-[-0.08em]"
              initial={reveal}
              whileInView={visible}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              DIGITAL
              <br />
              <span className="text-brand-accent">HARUS BERARTI.</span>
            </motion.blockquote>
            <p className="mx-auto mt-12 max-w-md font-body text-sm leading-7 text-slate-500">
              Bukan hanya cepat. Bukan hanya baru. Tetapi berguna, beretika, dan terasa di luar
              ruang diskusi.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
