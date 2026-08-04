import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function InvitationMoments() {
  return (
    <>
      <section className="bg-brand-primary text-white" aria-labelledby="invitation-title">
        <div className="mx-auto max-w-[1440px] px-3 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <header className="flex items-center justify-between border-b border-white/25 pb-3 font-heading text-[10px] uppercase tracking-[0.18em] text-white/65">
            <span className="text-brand-accent">07 / Invitation</span>
            <span>There is more than one way in</span>
          </header>
          <div className="editorial-grid relative mt-3 overflow-hidden border border-white/30 bg-[#0f7269] p-6 sm:p-10 lg:p-14">
            <span className="pointer-events-none absolute -right-8 -top-20 font-heading text-[22rem] font-semibold leading-none tracking-[-0.15em] text-white/[0.08]">
              IN
            </span>
            <div className="relative z-10 grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <h2
                id="invitation-title"
                className="max-w-5xl font-heading text-[clamp(3.4rem,8vw,8.5rem)] font-semibold leading-[0.82] tracking-[-0.085em]"
              >
                Ada lebih dari satu cara untuk
                <span className="text-[#b8f4d8]"> masuk.</span>
              </h2>
              <div className="border-t border-white/30 pt-6">
                <p className="max-w-sm font-body text-sm leading-7 text-white/75">
                  Bawa pertanyaan, keahlian, atau proyek. Ruang ini tumbuh ketika kamu ikut
                  bergerak.
                </p>
                <Link
                  className="mt-7 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-white transition-colors hover:text-[#b8f4d8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
                  to="/kontak"
                >
                  Mulai percakapan <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111a20] text-white" aria-labelledby="return-title">
        <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
          <div className="flex min-h-[62svh] flex-col justify-between border border-white/15 bg-[#16252c] p-5 sm:p-9 lg:p-14">
            <header className="flex items-start justify-between gap-8 border-b border-white/15 pb-4 font-heading text-[10px] uppercase tracking-[0.18em] text-white/45">
              <span className="text-brand-accent">08 / Return</span>
              <span className="max-w-[13rem] text-right">Kagama Digitama / Yogyakarta</span>
            </header>
            <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <h2
                id="return-title"
                className="font-heading text-[clamp(4rem,8.5vw,9rem)] font-semibold leading-[0.82] tracking-[-0.09em]"
              >
                Sampai
                <br />
                <span className="text-brand-accent">bertemu.</span>
              </h2>
              <div className="border-t border-white/15 pt-5 font-heading text-[10px] uppercase tracking-[0.16em] text-white/40">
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
        </div>
      </section>
    </>
  );
}
