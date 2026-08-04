import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages, homePrograms } from '@/pages/home/content';

export function MovementMoments() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section className="bg-[#111a20] text-white" aria-labelledby="movement-title">
        <div className="mx-auto max-w-[1440px] px-3 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <header className="flex items-center justify-between border-b border-white/15 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="text-brand-accent">05 / Movement</span>
            <span>Ideas in motion / Programs</span>
          </header>
          <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <div className="border border-white/15 bg-[#20343d] p-6 sm:p-9 lg:p-12">
              <h2
                id="movement-title"
                className="font-heading text-[clamp(4rem,8.5vw,9rem)] font-semibold leading-[0.8] tracking-[-0.09em]"
              >
                Ide tidak
                <br />
                <span className="text-brand-accent">tinggal.</span>
              </h2>
              <p className="mt-16 max-w-xs font-body text-sm leading-7 text-white/60">
                Ia berpindah lewat forum, sertifikasi, literasi, dan keberanian untuk mulai.
              </p>
            </div>
            <div className="border border-white/15 bg-[#16252c] p-6 sm:p-9">
              <div className="flex items-center justify-between font-heading text-[10px] uppercase tracking-[0.18em] text-white/45">
                <span>What moves next</span>
                <span>03 / 03</span>
              </div>
              <div className="mt-20 border-t border-white/20 pt-5">
                <span className="font-heading text-5xl font-semibold tracking-[-0.08em] text-brand-accent sm:text-7xl">
                  03
                </span>
                <p className="mt-4 max-w-xs font-body text-sm leading-7 text-white/60">
                  Program yang mengubah percakapan menjadi langkah nyata.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 overflow-hidden border border-white/15 bg-[#0d1519]">
            <div className="grid grid-cols-[3rem_1fr] gap-5 border-b border-white/15 px-5 py-4 font-heading text-[10px] uppercase tracking-[0.18em] text-white/35 sm:grid-cols-[4rem_1fr_12rem_2rem] sm:px-7">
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
                  <span className="font-heading text-lg font-medium leading-tight tracking-[-0.025em] text-white/90 sm:text-2xl">
                    {title}
                  </span>
                  <span className="col-start-2 font-body text-xs text-white/40 sm:col-start-auto">
                    {type}
                  </span>
                  <ArrowRight
                    className="col-start-2 text-brand-accent sm:col-start-auto"
                    size={18}
                    aria-hidden="true"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
          <Link
            className="mt-7 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-accent transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
            to="/program"
          >
            Lihat program <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-[#111a20] text-white" aria-labelledby="evidence-title">
        <div className="mx-auto max-w-[1440px] px-3 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <header className="flex items-center justify-between border-b border-white/15 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="text-brand-accent">06 / Evidence</span>
            <span>What remains / After the room</span>
          </header>
          <div className="mt-3 grid gap-3 lg:grid-cols-[1.45fr_0.55fr]">
            <div className="relative overflow-hidden border border-white/15 bg-[#20343d]">
              <EditorialPhoto
                frameClassName="aspect-[5/3]"
                imageClassName="opacity-60 grayscale-0"
                src={homeImages.workshop}
                alt="Peserta berkolaborasi dalam lokakarya digital"
                caption=""
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,26,32,0.9),transparent_70%)]" />
              <div className="editorial-grid pointer-events-none absolute inset-0 opacity-35" />
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8">
                <h2
                  id="evidence-title"
                  className="max-w-3xl font-heading text-[clamp(2.8rem,6.5vw,7rem)] font-medium leading-[0.86] tracking-[-0.075em]"
                >
                  Yang tertinggal adalah <span className="text-brand-accent">jejak.</span>
                </h2>
              </div>
            </div>
            <div className="editorial-grid flex flex-col justify-between border border-white/15 bg-[#1a2a31] p-6 sm:p-9">
              <div className="flex justify-between font-heading text-[10px] uppercase tracking-[0.18em] text-brand-accent">
                <span>Frame 02 / 03</span>
                <span>Evidence</span>
              </div>
              <p className="max-w-xs font-heading text-[clamp(1.35rem,2.2vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.045em] text-white/85">
                Setiap percakapan meninggalkan pengetahuan, koneksi, atau langkah kecil yang bisa
                diteruskan.
              </p>
              <div className="grid gap-3 font-heading text-[10px] uppercase tracking-[0.16em] text-white/45">
                <span>Listening / Sharing / Learning</span>
                <span>Building / Testing / Moving</span>
                <span className="text-brand-accent">Yogyakarta / Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
