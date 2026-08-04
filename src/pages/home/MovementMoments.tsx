import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialPhoto } from '@/pages/home/EditorialPhoto';
import { homeImages, homePrograms } from '@/pages/home/content';

export function MovementMoments() {
  return (
    <>
      <section className="bg-brand-primary text-white" aria-labelledby="movement-title">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 sm:py-32 lg:px-16 lg:py-40">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-7 lg:col-start-2">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-accent">
                04 / Movement
              </p>
              <h2
                id="movement-title"
                className="mt-8 max-w-4xl font-display text-7xl leading-[0.8] sm:text-8xl lg:text-9xl"
              >
                Ide tidak tinggal
                <br />
                di ruang diskusi.
              </h2>
            </div>
            <p className="max-w-xs font-body text-sm leading-7 text-white/70 lg:col-span-3 lg:col-start-9 lg:pt-16">
              Ia berpindah lewat forum, sertifikasi, literasi, dan keberanian untuk mulai.
            </p>
          </div>

          <div className="mt-24 overflow-x-auto border-y border-white/30" tabIndex={0}>
            <ul className="min-w-[48rem] divide-y divide-white/30">
              {homePrograms.map(([number, title, type]) => (
                <li
                  className="group grid grid-cols-[3rem_minmax(20rem,1fr)_12rem_2rem] items-center gap-5 py-7"
                  key={number}
                >
                  <span className="font-heading text-xs text-brand-accent">{number}</span>
                  <span className="font-heading text-lg font-semibold transition-transform duration-500 group-hover:translate-x-3 sm:text-2xl">
                    {title}
                  </span>
                  <span className="font-body text-xs text-white/60">{type}</span>
                  <ArrowRight
                    className="text-brand-accent transition-transform duration-500 group-hover:translate-x-2"
                    size={18}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </div>
          <Link
            className="mt-8 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-accent hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            to="/program"
          >
            Lihat program <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-ink text-white" aria-labelledby="evidence-title">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 sm:py-32 lg:px-16 lg:py-40">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-3 lg:col-start-1">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-accent">
                05 / Evidence
              </p>
              <h2
                id="evidence-title"
                className="mt-8 font-display text-7xl leading-[0.82] sm:text-8xl"
              >
                Yang
                <br />
                tertinggal
                <br />
                adalah jejak.
              </h2>
            </div>
            <div className="grid gap-14 sm:grid-cols-5 lg:col-span-8 lg:col-start-5 lg:grid-cols-8 lg:items-end">
              <EditorialPhoto
                className="sm:col-span-3 lg:col-span-5"
                src={homeImages.listening}
                alt="Sekelompok orang mendengarkan percakapan dalam sebuah pertemuan"
                caption="Listening / Sharing / Learning"
              />
              <div className="sm:col-span-2 lg:col-span-3 lg:pb-16">
                <p className="font-body text-lg leading-8 text-slate-300">
                  Setiap percakapan meninggalkan sesuatu: pengetahuan, koneksi, atau langkah kecil
                  yang bisa diteruskan.
                </p>
                <div className="mt-10 border-t border-white/20 pt-4 font-heading text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Yogyakarta / Indonesia
                </div>
              </div>
              <EditorialPhoto
                className="sm:col-span-3 sm:col-start-2 lg:col-span-4 lg:col-start-4 lg:-mt-16"
                src={homeImages.workshop}
                alt="Peserta berkolaborasi dalam lokakarya digital"
                caption="Building / Testing / Moving"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
