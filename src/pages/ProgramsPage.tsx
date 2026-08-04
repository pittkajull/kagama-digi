import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  [
    '01',
    'Java Influencer / Innovation Summit',
    'Forum lintas profesi untuk bertukar gagasan dan memperluas jejaring inovasi digital.',
  ],
  [
    '02',
    'LSP Kagama Digi',
    'Jalur pengembangan kompetensi profesional melalui sertifikasi yang relevan.',
  ],
  [
    '03',
    'Indonesia Mengajar Digital',
    'Program literasi yang membawa pengetahuan digital lebih dekat kepada masyarakat.',
  ],
];

export default function ProgramsPage() {
  return (
    <div>
      <section className="bg-surface-soft">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
            Program &amp; Aktivasi
          </p>
          <h1 className="mt-8 max-w-4xl font-display text-7xl leading-[0.82] sm:text-[9rem]">
            Ideas become
            <br />
            <span className="text-brand-primary">movement.</span>
          </h1>
          <p className="mt-10 max-w-xl font-body text-lg leading-8 text-slate-600">
            Program Kagama Digi dirancang untuk membuka percakapan, membangun kapasitas, dan
            menghasilkan kolaborasi yang dapat dirasakan.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="grid border-t border-ink/15">
          {programs.map(([number, title, description]) => (
            <article
              className="grid gap-6 border-b border-ink/15 py-10 md:grid-cols-[5rem_1fr_0.8fr_auto] md:items-center"
              key={number}
            >
              <span className="font-heading text-xs text-brand-primary">{number}</span>
              <h2 className="font-heading text-2xl font-semibold text-ink">{title}</h2>
              <p className="font-body text-sm leading-7 text-slate-600">{description}</p>
              <Link
                className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary"
                to="/kontak"
                aria-label={`Tanyakan tentang ${title}`}
              >
                Tanyakan <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
