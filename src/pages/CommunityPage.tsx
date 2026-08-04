import { ArrowUpRight, Users, Handshake, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const paths = [
  {
    icon: Users,
    title: 'Bergabung',
    text: 'Masuk ke ruang percakapan dan temui orang-orang yang bergerak di bidang digital.',
  },
  {
    icon: BookOpen,
    title: 'Belajar',
    text: 'Ikuti program, diskusi, dan aktivasi untuk memperluas wawasan serta kemampuan.',
  },
  {
    icon: Handshake,
    title: 'Berkolaborasi',
    text: 'Bawa pertanyaan, keahlian, atau proyek untuk dikerjakan bersama.',
  },
];

export default function CommunityPage() {
  return (
    <div>
      <section className="bg-brand-primary text-white">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            Komunitas
          </p>
          <h1 className="mt-8 max-w-5xl font-display text-7xl leading-[0.82] sm:text-[9rem]">
            Find your
            <br />
            <span className="text-brand-accent">way in.</span>
          </h1>
          <p className="mt-10 max-w-xl font-body text-lg leading-8 text-white/75">
            Tidak ada satu cara untuk berkontribusi. Kagama Digi terbuka bagi siapa pun yang ingin
            berbagi pengetahuan dan membangun dampak bersama.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="grid gap-6 md:grid-cols-3">
          {paths.map(({ icon: Icon, title, text }) => (
            <article className="border-t-2 border-brand-primary pt-6" key={title}>
              <Icon className="text-brand-primary" size={28} />
              <h2 className="mt-8 font-display text-5xl">{title}</h2>
              <p className="mt-4 font-body text-sm leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl font-body text-lg leading-8 text-ink">
            Siap masuk ke percakapan yang lebih besar?
          </p>
          <Link
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary"
            to="/kontak"
          >
            Mulai dari sini <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
