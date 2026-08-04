import { ArrowDownRight, ArrowUpRight, CircleArrowOutUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const programs = [
  { number: '01', title: 'Java Influencer / Innovation Summit', type: 'Forum & jejaring' },
  { number: '02', title: 'LSP Kagama Digi', type: 'Sertifikasi profesi' },
  { number: '03', title: 'Indonesia Mengajar Digital', type: 'Literasi & pendidikan' },
];

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-surface-soft">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-wide items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-24">
        <div className="relative z-10">
          <p className="mb-7 flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
            <span className="h-px w-10 bg-brand-primary" /> Komunitas Digital &amp; Inovasi
          </p>
          <h1 className="max-w-3xl font-display text-[clamp(4.5rem,11vw,9rem)] leading-[0.82] tracking-wide text-ink">
            Knowledge
            <br />
            <span className="text-brand-primary">in motion.</span>
          </h1>
          <p className="mt-8 max-w-xl font-body text-lg leading-8 text-slate-600">
            Kagama Digi mempertemukan alumni, pegiat digital, akademisi, dan stakeholder untuk
            membangun kolaborasi yang berkualitas, beretika, dan berdampak.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button>Jelajahi komunitas</Button>
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 font-heading text-sm font-semibold text-ink transition hover:border-brand-primary hover:text-brand-primary"
              to="/program"
            >
              Lihat program <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="relative min-h-[28rem] lg:min-h-[40rem]">
          <div className="absolute inset-x-8 top-0 bottom-8 rounded-[2rem] bg-brand-primary" />
          <div className="absolute inset-0 grid overflow-hidden rounded-[2rem] border border-white/60 bg-ink p-6 shadow-soft lg:p-10">
            <div className="flex items-start justify-between font-heading text-[10px] uppercase tracking-[0.2em] text-brand-accent">
              <span>Field note / 2026</span>
              <span>Yogyakarta</span>
            </div>
            <div className="relative self-center">
              <div className="absolute -left-4 top-3 h-px w-20 bg-brand-accent/60" />
              <p className="font-display text-[8rem] leading-[0.75] text-white sm:text-[10rem]">
                Digi
              </p>
              <p className="mt-4 max-w-[15rem] font-body text-sm leading-6 text-slate-300">
                Ruang untuk bertemu, belajar, dan mengubah ide menjadi gerak bersama.
              </p>
            </div>
            <div className="flex items-end justify-between font-body text-xs text-slate-400">
              <span>UGM · KAGAMA</span>
              <ArrowDownRight className="text-brand-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-0 lg:py-32">
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
            01 / About
          </p>
          <h2 className="mt-6 max-w-sm font-display text-6xl leading-[0.9] text-ink sm:text-7xl">
            A network
            <br />
            with a point
            <br />
            of view.
          </h2>
        </div>
        <div className="lg:pt-12">
          <p className="max-w-2xl font-body text-2xl leading-[1.45] text-ink">
            Kami menciptakan ruang bagi insan Kagama untuk memperluas pengetahuan digital dan
            membangun koneksi yang punya arti.
          </p>
          <p className="mt-8 max-w-xl font-body text-base leading-8 text-slate-600">
            Kagama Digi mempertemukan akademisi, praktisi, influencer, masyarakat, dan stakeholder
            melalui konten, program, serta kolaborasi yang terbuka dan berdampak positif.
          </p>
          <Link
            className="mt-8 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary hover:text-ink"
            to="/tentang"
          >
            Cerita kami <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MissionSection() {
  const values = ['Literasi digital', 'Kolaborasi profesional', 'Inovasi berdampak'];
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto grid max-w-wide gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-16 lg:py-32">
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            02 / Our direction
          </p>
          <h2 className="mt-6 max-w-sm font-display text-6xl leading-[0.88] text-white sm:text-7xl">
            Make digital
            <br />
            <span className="text-brand-accent">matter.</span>
          </h2>
        </div>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {values.map((value, index) => (
            <div className="flex gap-6 py-7" key={value}>
              <span className="font-heading text-xs text-brand-accent">0{index + 1}</span>
              <div>
                <h3 className="font-heading text-xl font-semibold">{value}</h3>
                <p className="mt-2 max-w-md font-body text-sm leading-7 text-slate-300">
                  Mengubah pengetahuan menjadi percakapan, percakapan menjadi kolaborasi, dan
                  kolaborasi menjadi manfaat yang nyata.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramsSection() {
  return (
    <section className="bg-surface-soft">
      <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              03 / Programs
            </p>
            <h2 className="mt-5 font-display text-6xl leading-none text-ink sm:text-7xl">
              From ideas
              <br />
              to action.
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary"
            to="/program"
          >
            Semua program <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="mt-14 grid gap-0 border-t border-ink/15">
          {programs.map((program) => (
            <Link
              className="group grid gap-4 border-b border-ink/15 py-7 transition-colors hover:bg-brand-primary hover:px-5 hover:text-white md:grid-cols-[4rem_1fr_0.7fr_auto] md:items-center"
              key={program.number}
              to="/program"
            >
              <span className="font-heading text-xs text-brand-primary group-hover:text-brand-accent">
                {program.number}
              </span>
              <h3 className="font-heading text-xl font-semibold md:text-2xl">{program.title}</h3>
              <span className="font-body text-sm text-slate-500 group-hover:text-white/70">
                {program.type}
              </span>
              <CircleArrowOutUpRight
                className="text-brand-primary group-hover:text-brand-accent"
                size={22}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="bg-brand-primary">
      <div className="mx-auto grid max-w-wide gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16 lg:py-28">
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            04 / Take part
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-6xl leading-[0.88] text-white sm:text-8xl">
            Bring your
            <br />
            point of view.
          </h2>
          <p className="mt-7 max-w-xl font-body text-base leading-7 text-white/75">
            Bergabung sebagai anggota, peserta program, atau partner kolaborasi—selalu ada cara
            untuk ikut menggerakkan pengetahuan.
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-heading text-sm font-semibold text-brand-primary transition hover:bg-brand-accent"
          to="/kontak"
        >
          Mulai percakapan <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
