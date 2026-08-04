import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages } from '@/pages/home/content';

export function GatheringMoments() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section
        id="recognition"
        className="bg-[#111a20] text-white"
        aria-labelledby="recognition-title"
      >
        <div className="mx-auto max-w-[1440px] px-3 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <header className="flex items-center justify-between border-b border-white/15 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="text-brand-accent">02 / Recognition</span>
            <span>Find the room / Find the question</span>
          </header>
          <div className="mt-3 grid gap-3 lg:grid-cols-[1.45fr_0.55fr]">
            <div className="relative overflow-hidden border border-white/15 bg-[#21353e]">
              <EditorialPhoto
                frameClassName="aspect-[5/3]"
                imageClassName="opacity-70 grayscale-0"
                src={homeImages.gathering}
                alt="Orang-orang berdiskusi bersama di sekitar meja kerja"
                caption=""
                loading="eager"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,26,32,0.85),transparent_65%)]" />
              <div className="editorial-grid pointer-events-none absolute inset-0 opacity-30" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-5 sm:inset-x-8 sm:bottom-8">
                <motion.h2
                  id="recognition-title"
                  className="max-w-2xl font-heading text-[clamp(2.3rem,5vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.065em]"
                  initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  Di sini, seseorang selalu sedang membawa pertanyaan.
                </motion.h2>
                <span className="hidden font-heading text-[10px] uppercase tracking-[0.18em] text-white/60 sm:block">
                  Frame 01 / 03
                </span>
              </div>
            </div>
            <div className="editorial-grid flex min-h-[22rem] flex-col justify-between border border-white/15 bg-[#1a2a31] p-6 sm:p-8 lg:min-h-0">
              <div className="flex justify-between font-heading text-[10px] uppercase tracking-[0.18em] text-brand-accent">
                <span>Inside the room</span>
                <span>01</span>
              </div>
              <p className="max-w-xs font-body text-sm leading-7 text-white/70">
                Sebuah tempat tidak dimulai dari alamat. Ia dimulai ketika orang merasa bisa datang.
              </p>
              <div className="font-heading text-[10px] uppercase tracking-[0.16em] text-white/45">
                Kagama Digitama / Yogyakarta
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="gathering"
        className="bg-[#dce7e2] text-[#111a20]"
        aria-labelledby="gathering-title"
      >
        <div className="mx-auto max-w-[1440px] px-3 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <header className="flex items-center justify-between border-b border-[#111a20]/20 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-[#111a20]/55">
            <span className="text-brand-primary">03 / Gathering</span>
            <span>Many backgrounds / One room</span>
          </header>
          <div className="mt-3 grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border border-[#111a20]/20 bg-[#c4d7d1] p-6 sm:p-9">
              <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-brand-primary">
                The network
              </p>
              <h2
                id="gathering-title"
                className="mt-20 font-heading text-[clamp(4rem,9vw,9.5rem)] font-semibold leading-[0.8] tracking-[-0.09em]"
              >
                Orang
                <br />
                <span className="text-brand-primary">bertemu.</span>
              </h2>
            </div>
            <div className="border border-[#111a20]/20 bg-[#f1f5f1] p-6 sm:p-9 lg:p-12">
              <p className="max-w-2xl font-heading text-[clamp(1.55rem,3.3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.055em]">
                Akademisi, praktisi, influencer, masyarakat, dan stakeholder mengerjakan pertanyaan
                yang sama.
              </p>
              <div className="mt-16 grid border-t border-[#111a20]/20 sm:grid-cols-2">
                <p className="border-b border-[#111a20]/20 py-6 font-body text-sm leading-7 text-[#111a20]/65 sm:border-b-0 sm:border-r sm:pr-8">
                  Konten membuka akses terhadap pengetahuan digital yang relevan dan kritis.
                </p>
                <p className="py-6 font-body text-sm leading-7 text-[#111a20]/65 sm:pl-8">
                  Program memberi ruang untuk belajar, mencoba, dan bertumbuh bersama.
                </p>
              </div>
              <Link
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:text-[#111a20] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/komunitas"
              >
                Temui komunitas <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111a20] text-white" aria-labelledby="reflection-title">
        <div className="mx-auto max-w-[1440px] px-3 py-20 sm:px-6 sm:py-28 lg:px-10 lg:py-32">
          <div className="editorial-grid relative overflow-hidden border border-white/15 bg-[#1a2b33] px-5 py-24 text-center sm:px-10 sm:py-32 lg:py-40">
            <span className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-heading text-[23vw] font-semibold leading-none tracking-[-0.1em] text-white/[0.055]">
              MEANING
            </span>
            <p className="relative z-10 font-heading text-[10px] uppercase tracking-[0.2em] text-brand-accent">
              04 / Reflection
            </p>
            <motion.blockquote
              id="reflection-title"
              className="relative z-10 mt-12 font-heading text-[clamp(3.5rem,8.5vw,8.8rem)] font-medium leading-[0.84] tracking-[-0.08em]"
              initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              DIGITAL
              <br />
              <span className="text-brand-accent">HARUS BERARTI.</span>
            </motion.blockquote>
            <p className="relative z-10 mx-auto mt-12 max-w-md font-body text-sm leading-7 text-white/55">
              Bukan hanya cepat. Bukan hanya baru. Tetapi berguna, beretika, dan terasa di luar
              ruang diskusi.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
