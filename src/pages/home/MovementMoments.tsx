import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages, homePrograms } from '@/pages/home/content';

export function MovementMoments() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section className="bg-[#0c151a] text-white" aria-labelledby="movement-title">
        <div className="mx-auto max-w-[1440px] border-x border-white/10 px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <header className="flex items-end justify-between gap-8 border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <span className="text-brand-accent">04 / Movement</span>
            <span>Ideas in motion / Programs</span>
          </header>

          <div className="grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h2
              id="movement-title"
              className="font-heading text-[clamp(4rem,9vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.08em]"
            >
              Ide tidak
              <br />
              <span className="text-brand-accent">tinggal.</span>
            </h2>
            <p className="max-w-sm font-body text-sm leading-7 text-slate-400 lg:pb-3">
              Ia berpindah lewat forum, sertifikasi, literasi, dan keberanian untuk mulai.
            </p>
          </div>

          <div className="editorial-grid border border-white/15">
            <div className="grid grid-cols-[3rem_1fr] gap-5 border-b border-white/15 px-5 py-4 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:grid-cols-[4rem_1fr_12rem_2rem] sm:px-7">
              <span>No.</span>
              <span>Program</span>
              <span className="hidden sm:block">Format</span>
              <span aria-hidden="true" />
            </div>
            <ul>
              {homePrograms.map(([number, title, type]) => (
                <motion.li
                  key={number}
                  className="group grid grid-cols-[3rem_1fr] gap-5 border-b border-white/15 px-5 py-7 last:border-b-0 sm:grid-cols-[4rem_1fr_12rem_2rem] sm:items-center sm:px-7"
                  whileHover={reducedMotion ? undefined : { x: 8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  <span className="font-heading text-xs text-brand-accent">{number}</span>
                  <span className="font-heading text-lg font-medium leading-tight tracking-[-0.025em] text-white/90 transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl">
                    {title}
                  </span>
                  <span className="col-start-2 font-body text-xs text-slate-500 sm:col-start-auto">
                    {type}
                  </span>
                  <ArrowRight
                    className="col-start-2 text-brand-accent transition-transform duration-500 group-hover:translate-x-2 sm:col-start-auto"
                    size={18}
                    aria-hidden="true"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
          <Link
            className="mt-8 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-accent transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
            to="/program"
          >
            Lihat program <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-[#070a0c] text-white" aria-labelledby="evidence-title">
        <div className="mx-auto max-w-[1440px] border-x border-white/10 px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <header className="flex items-end justify-between gap-8 border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <span className="text-brand-accent">05 / Evidence</span>
            <span>What remains / After the room</span>
          </header>

          <div className="relative mt-6 overflow-hidden border border-white/15 bg-[#1c2a2f]">
            <EditorialPhoto
              frameClassName="aspect-[16/8]"
              imageClassName="grayscale-0 opacity-55"
              src={homeImages.workshop}
              alt="Peserta berkolaborasi dalam lokakarya digital"
              caption=""
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,12,0.88),rgba(7,10,12,0.12)_75%)]" />
            <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-6 sm:inset-x-8 sm:bottom-9">
              <h2
                id="evidence-title"
                className="max-w-2xl font-heading text-[clamp(2.8rem,7vw,7rem)] font-medium leading-[0.86] tracking-[-0.07em]"
              >
                Yang tertinggal
                <br />
                adalah <span className="text-brand-accent">jejak.</span>
              </h2>
              <span className="hidden font-heading text-[10px] uppercase tracking-[0.18em] text-white/60 sm:block">
                Frame 02 / 03
              </span>
            </div>
          </div>

          <div className="grid border-b border-white/15 lg:grid-cols-[1.15fr_0.85fr]">
            <p className="py-8 font-heading text-[clamp(1.4rem,2.6vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.04em] text-white/85 lg:pr-16">
              Setiap percakapan meninggalkan sesuatu: pengetahuan, koneksi, atau langkah kecil yang
              bisa diteruskan.
            </p>
            <div className="grid gap-4 border-t border-white/15 py-8 font-heading text-[10px] uppercase tracking-[0.16em] text-slate-500 lg:border-l lg:border-t-0 lg:pl-10">
              <span>Listening / Sharing / Learning</span>
              <span>Building / Testing / Moving</span>
              <span className="text-brand-accent">Yogyakarta / Indonesia</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
