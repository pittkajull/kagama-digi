import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CircleArrowOutUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    number: '01',
    title: 'Java Influencer / Innovation Summit',
    type: 'Forum & jejaring',
    description: 'Mempertemukan suara dan perspektif yang membentuk masa depan digital.',
  },
  {
    number: '02',
    title: 'LSP Kagama Digi',
    type: 'Sertifikasi profesi',
    description: 'Mendorong kompetensi digital yang dapat diakui dan terus berkembang.',
  },
  {
    number: '03',
    title: 'Indonesia Mengajar Digital',
    type: 'Literasi & pendidikan',
    description: 'Membawa pengetahuan digital lebih dekat kepada masyarakat.',
  },
];

const principles = [
  {
    number: '01',
    title: 'Literasi digital',
    description: 'Membuka akses terhadap pengetahuan yang relevan, kritis, dan dapat digunakan.',
    note: 'ACCESS / KNOWLEDGE',
  },
  {
    number: '02',
    title: 'Kolaborasi profesional',
    description: 'Mempertemukan orang lintas profesi untuk mengerjakan pertanyaan yang sama.',
    note: 'NETWORK / PRACTICE',
  },
  {
    number: '03',
    title: 'Inovasi berdampak',
    description:
      'Mendorong karya digital yang beretika, berguna, dan terasa di luar ruang diskusi.',
    note: 'ACTION / IMPACT',
  },
];

export function SignalSection() {
  return (
    <section
      className="border-b border-ink/10 bg-white"
      aria-label="Kagama Digi dalam angka dan fokus"
    >
      <div className="mx-auto grid max-w-wide divide-y divide-ink/10 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
        <div className="py-8 md:px-8 md:py-10 md:first:pl-0">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Fokus
          </p>
          <p className="mt-3 font-display text-5xl leading-none text-ink">Digital &amp; inovasi</p>
        </div>
        <div className="py-8 md:px-8 md:py-10">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Basis
          </p>
          <p className="mt-3 font-display text-5xl leading-none text-ink">Alumni UGM</p>
        </div>
        <div className="py-8 md:px-8 md:py-10 md:last:pr-0">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Jangkauan
          </p>
          <p className="mt-3 font-display text-5xl leading-none text-ink">Yogyakarta / Indonesia</p>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="border-b border-border bg-white" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-wide gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-16 lg:py-36">
        <div className="flex items-start gap-5">
          <span className="font-heading text-xs font-semibold text-brand-primary">01</span>
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              The network
            </p>
            <h2
              id="about-title"
              className="mt-6 max-w-sm font-display text-7xl leading-[0.82] text-ink sm:text-8xl"
            >
              A point
              <br />
              of view.
            </h2>
          </div>
        </div>
        <div className="lg:pt-8">
          <motion.p
            className="max-w-3xl font-body text-[clamp(1.45rem,3vw,2.35rem)] leading-[1.35] text-ink"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            Kagama Digi menciptakan ruang bagi insan Kagama untuk memperluas pengetahuan digital dan
            membangun koneksi yang punya arti.
          </motion.p>
          <div className="mt-12 grid border-t border-ink/15 sm:grid-cols-2">
            <div className="border-b border-ink/15 py-6 sm:border-r sm:pr-8">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                Kami mempertemukan
              </p>
              <p className="mt-4 font-body text-sm leading-7 text-slate-600">
                Akademisi, praktisi, influencer, masyarakat, dan stakeholder.
              </p>
            </div>
            <div className="border-b border-ink/15 py-6 sm:pl-8">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                Melalui
              </p>
              <p className="mt-4 font-body text-sm leading-7 text-slate-600">
                Konten, program, dan kolaborasi yang berkualitas serta beretika.
              </p>
            </div>
          </div>
          <Link
            className="mt-8 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
            to="/tentang"
          >
            Baca cerita kami <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MissionSection() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="bg-ink text-white" aria-labelledby="mission-title">
      <div className="mx-auto grid max-w-wide gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:px-16 lg:py-36">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            02 / Direction
          </p>
          <h2
            id="mission-title"
            className="mt-6 max-w-sm font-display text-7xl leading-[0.8] text-white sm:text-8xl"
          >
            Make
            <br />
            digital
            <br />
            <span className="text-brand-accent">matter.</span>
          </h2>
          <p className="mt-8 max-w-xs font-body text-sm leading-7 text-slate-400">
            Tiga prinsip yang menjaga Kagama Digi tetap terbuka, relevan, dan berorientasi pada
            manfaat.
          </p>
        </div>
        <div className="border-t border-white/20">
          {principles.map((principle, index) => (
            <motion.article
              className="group grid gap-6 border-b border-white/20 py-9 md:grid-cols-[3rem_1fr_auto] md:items-start"
              key={principle.number}
              initial={reducedMotion ? undefined : { opacity: 0, x: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.55, ease: 'easeOut' }}
            >
              <span className="font-heading text-xs text-brand-accent">{principle.number}</span>
              <div>
                <h3 className="font-heading text-2xl font-semibold transition-colors group-hover:text-brand-accent">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-lg font-body text-sm leading-7 text-slate-300">
                  {principle.description}
                </p>
              </div>
              <span className="font-heading text-[10px] tracking-[0.18em] text-slate-500 md:pt-1">
                {principle.note}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramsSection() {
  return (
    <section className="bg-surface-soft" aria-labelledby="programs-title">
      <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              03 / Programs
            </p>
            <h2
              id="programs-title"
              className="mt-5 max-w-md font-display text-7xl leading-[0.82] text-ink sm:text-8xl"
            >
              From ideas
              <br />
              to action.
            </h2>
          </div>
          <p className="max-w-md font-body text-base leading-8 text-slate-600 lg:justify-self-end">
            Program Kagama Digi menjadi tempat ide diuji, kompetensi dibangun, dan jejaring bergerak
            melampaui percakapan.
          </p>
        </div>
        <ul className="mt-16 grid gap-3">
          {programs.map((program) => (
            <li key={program.number}>
              <Link
                className="group relative grid gap-5 overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white p-6 transition-colors hover:bg-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60 md:grid-cols-[4rem_1fr_0.7fr_auto] md:items-center md:p-8"
                to="/program"
              >
                <span className="font-heading text-xs text-brand-primary group-hover:text-brand-accent">
                  {program.number}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-ink transition-colors group-hover:text-white md:text-2xl">
                    {program.title}
                  </h3>
                  <p className="mt-2 max-w-lg font-body text-sm leading-6 text-slate-500 transition-colors group-hover:text-white/70">
                    {program.description}
                  </p>
                </div>
                <span className="font-body text-sm text-slate-500 transition-colors group-hover:text-white/70">
                  {program.type}
                </span>
                <CircleArrowOutUpRight
                  className="text-brand-primary transition-colors group-hover:text-brand-accent"
                  size={22}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="mt-8 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
          to="/program"
        >
          Lihat semua program <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function ParticipationSection() {
  const paths = [
    {
      number: '01',
      title: 'Join',
      text: 'Masuk ke percakapan dan temui jejaring yang bergerak di bidang digital.',
      to: '/komunitas',
    },
    {
      number: '02',
      title: 'Learn',
      text: 'Ikuti program dan aktivitas untuk memperluas wawasan serta kemampuan.',
      to: '/program',
    },
    {
      number: '03',
      title: 'Build',
      text: 'Bawa pertanyaan, keahlian, atau proyek untuk dikerjakan bersama.',
      to: '/kontak',
    },
  ];
  return (
    <section className="bg-brand-primary text-white" aria-labelledby="participation-title">
      <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
        <div className="flex flex-col justify-between gap-8 border-b border-white/25 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
              04 / Take part
            </p>
            <h2
              id="participation-title"
              className="mt-5 max-w-3xl font-display text-7xl leading-[0.8] sm:text-8xl"
            >
              There is more
              <br />
              than one way in.
            </h2>
          </div>
          <p className="max-w-xs font-body text-sm leading-7 text-white/70">
            Komunitas tumbuh ketika lebih banyak orang menemukan cara yang tepat untuk
            berkontribusi.
          </p>
        </div>
        <div className="grid divide-y divide-white/25 md:grid-cols-3 md:divide-x md:divide-y-0">
          {paths.map((path) => (
            <Link
              className="group py-8 md:px-8 md:first:pl-0 md:last:pr-0"
              key={path.number}
              to={path.to}
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs text-brand-accent">{path.number}</span>
                <Plus
                  className="transition-transform group-hover:rotate-90"
                  size={20}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-12 font-display text-6xl leading-none">{path.title}</h3>
              <p className="mt-4 max-w-xs font-body text-sm leading-7 text-white/70">{path.text}</p>
              <span className="mt-7 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">
                Explore <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
