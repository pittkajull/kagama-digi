import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-wide px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-6xl leading-[0.8] tracking-wide text-brand-accent">
              KAGAMA
              <br />
              DIGI
            </p>
            <p className="mt-8 max-w-xs font-body text-sm leading-7 text-slate-300">
              Ruang kolaborasi insan Kagama untuk memperluas wawasan, jejaring, dan dampak digital
              di Yogyakarta dan Indonesia.
            </p>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Jelajahi
            </p>
            <div className="mt-5 flex flex-col gap-3 font-body text-sm text-slate-300">
              <Link className="hover:text-white" to="/tentang">
                Tentang
              </Link>
              <Link className="hover:text-white" to="/program">
                Program
              </Link>
              <Link className="hover:text-white" to="/komunitas">
                Komunitas
              </Link>
              <Link className="hover:text-white" to="/kontak">
                Kontak
              </Link>
            </div>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Terhubung
            </p>
            <div className="mt-5 flex flex-col gap-3 font-body text-sm text-slate-300">
              <a className="hover:text-white" href="mailto:kagamadigi@ugm.ac.id">
                kagamadigi@ugm.ac.id
              </a>
              <span>Yogyakarta, Indonesia</span>
              <a
                className="hover:text-white"
                href="https://bit.ly/grupwhatsappkagamadigi"
                target="_blank"
                rel="noreferrer"
              >
                Grup WhatsApp <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </div>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Hubungi
            </p>
            <div className="mt-5 flex gap-3">
              <a
                className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-brand-accent hover:text-brand-accent"
                href="mailto:kagamadigi@ugm.ac.id"
                aria-label="Email Kagama Digi"
              >
                <Mail size={18} />
              </a>
              <a
                className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-brand-accent hover:text-brand-accent"
                href="https://bit.ly/grupwhatsappkagamadigi"
                target="_blank"
                rel="noreferrer"
                aria-label="Grup WhatsApp Kagama Digi"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 font-body text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Kagama Digi · Keluarga Alumni Universitas Gadjah Mada</span>
          <span>Digital &amp; Inovasi</span>
        </div>
      </div>
    </footer>
  );
}
