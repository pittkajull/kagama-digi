import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function InvitationMoments() {
  return (
    <>
      <section className="bg-brand-primary text-white" aria-labelledby="invitation-title">
        <div className="mx-auto max-w-[1440px] border-x border-white/20 px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <header className="flex items-end justify-between gap-8 border-b border-white/30 pb-4 font-heading text-[10px] uppercase tracking-[0.2em] text-white/65">
            <span className="text-brand-accent">06 / Invitation</span>
            <span>There is more than one way in</span>
          </header>

          <div className="editorial-grid relative mt-6 overflow-hidden border border-white/30 px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-32">
            <span className="pointer-events-none absolute -right-10 -top-16 font-heading text-[22rem] font-semibold leading-none tracking-[-0.14em] text-white/[0.08]">
              IN
            </span>
            <div className="relative z-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <h2
                id="invitation-title"
                className="max-w-5xl font-heading text-[clamp(3.8rem,8.5vw,9rem)] font-semibold leading-[0.82] tracking-[-0.08em]"
              >
                Ada lebih dari satu cara untuk
                <span className="text-brand-accent"> masuk.</span>
              </h2>
              <div className="border-t border-white/30 pt-6 lg:pb-2">
                <p className="max-w-sm font-body text-sm leading-7 text-white/75">
                  Bawa pertanyaan, keahlian, atau proyek. Ruang ini tumbuh ketika kamu ikut
                  bergerak.
                </p>
                <Link
                  className="mt-7 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
                  to="/kontak"
                >
                  Mulai percakapan <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#070a0c] text-white" aria-labelledby="return-title">
        <div className="mx-auto flex min-h-[65svh] max-w-[1440px] flex-col justify-between border-x border-white/10 px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <header className="flex items-start justify-between gap-8 border-b border-white/15 pb-5 font-heading text-[10px] uppercase tracking-[0.2em] text-slate-500">
            <span className="text-brand-accent">07 / Return</span>
            <span className="max-w-[13rem] text-right">Kagama Digitama / Yogyakarta</span>
          </header>
          <div className="grid gap-12 pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h2
              id="return-title"
              className="font-heading text-[clamp(4rem,9vw,9rem)] font-semibold leading-[0.82] tracking-[-0.08em]"
            >
              Sampai
              <br />
              <span className="text-brand-accent">bertemu.</span>
            </h2>
            <div className="border-t border-white/15 pt-5 font-heading text-[10px] uppercase tracking-[0.16em] text-slate-500">
              <p>© 2026 Keluarga Alumni Universitas Gadjah Mada</p>
              <a
                className="mt-7 inline-flex min-h-11 items-center gap-2 text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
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
