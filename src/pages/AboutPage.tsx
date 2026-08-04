import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

const principles = [
  'Membuka akses terhadap pengetahuan digital yang relevan.',
  'Mempertemukan orang lintas profesi untuk belajar bersama.',
  'Mendorong karya digital yang beretika dan bermanfaat.',
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            01 / Tentang Kagama Digi
          </p>
          <h1 className="mt-8 max-w-5xl font-display text-7xl leading-[0.82] sm:text-[9rem]">
            A community
            <br />
            <span className="text-brand-accent">in motion.</span>
          </h1>
          <p className="mt-10 max-w-2xl font-body text-lg leading-8 text-slate-300">
            Kagama Digi adalah ruang kolaborasi profesional alumni UGM yang mempertemukan
            pengetahuan, jejaring, dan aksi di bidang digital dan inovasi.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-content gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-0 lg:py-32">
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
            Our belief
          </p>
          <h2 className="mt-6 font-display text-6xl leading-[0.88]">
            Knowledge
            <br />
            needs
            <br />
            people.
          </h2>
        </div>
        <div>
          <p className="font-body text-xl leading-8 text-ink">
            Kemajuan digital tidak dibangun oleh teknologi saja. Ia tumbuh ketika orang dengan
            pengalaman berbeda bersedia berbagi, mendengar, dan bekerja pada masalah yang sama.
          </p>
          <div className="mt-10 border-t border-border">
            {principles.map((principle) => (
              <div className="flex gap-4 border-b border-border py-5" key={principle}>
                <Check className="mt-1 shrink-0 text-brand-primary" size={19} />
                <p className="font-body text-base leading-7 text-slate-600">{principle}</p>
              </div>
            ))}
          </div>
          <Link
            className="mt-9 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary"
            to="/program"
          >
            Lihat program kami <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
