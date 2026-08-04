import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function InvitationMoments() {
  return (
    <>
      <section className="bg-surface-paper" aria-labelledby="invitation-title">
        <div className="mx-auto grid min-h-[85svh] max-w-wide grid-cols-4 content-center gap-x-4 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-x-6 lg:px-16 lg:py-32">
          <div className="col-span-4 lg:col-span-9 lg:col-start-2">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary">
              06 / Invitation
            </p>
            <h2
              id="invitation-title"
              className="mt-10 max-w-5xl font-display text-[clamp(4.5rem,10.5vw,10rem)] leading-[0.8]"
            >
              Ada lebih dari satu cara untuk
              <span className="text-brand-primary"> masuk.</span>
            </h2>
            <div className="mt-14 flex flex-col gap-7 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between lg:ml-[33.333%]">
              <p className="max-w-sm font-body text-sm leading-7 text-slate-600">
                Bawa pertanyaan, keahlian, atau proyek. Ruang ini tumbuh ketika kamu ikut bergerak.
              </p>
              <Link
                className="inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                to="/kontak"
              >
                Mulai percakapan <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white" aria-labelledby="return-title">
        <div className="mx-auto flex min-h-[55svh] max-w-wide flex-col justify-between px-5 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-16">
          <div className="flex items-start justify-between gap-8 border-b border-white/20 pb-6">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-accent">
              07 / Return
            </p>
            <p className="text-right font-heading text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Kagama Digitama / Digital &amp; Inovasi / Yogyakarta
            </p>
          </div>
          <div>
            <h2 id="return-title" className="font-display text-7xl leading-[0.8] sm:text-9xl">
              Sampai
              <br />
              <span className="text-brand-accent">bertemu.</span>
            </h2>
            <div className="mt-12 flex flex-col gap-5 border-t border-white/20 pt-5 font-heading text-xs uppercase tracking-[0.16em] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <span>© 2026 Keluarga Alumni Universitas Gadjah Mada</span>
              <a
                className="inline-flex min-h-11 items-center gap-2 text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                href="#opening-title"
              >
                Kembali ke awal <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
