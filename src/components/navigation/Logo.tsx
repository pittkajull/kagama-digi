import { Link } from 'react-router-dom';

export function Logo() {
  return (
    <Link className="group inline-flex items-center gap-3" to="/" aria-label="Kagama Digi beranda">
      <span className="grid size-10 place-items-center rounded-xl bg-brand-primary text-white transition-transform group-hover:-rotate-6">
        <span className="font-display text-2xl leading-none">K</span>
      </span>
      <span className="leading-none">
        <span className="block font-heading text-sm font-semibold tracking-[0.18em]">
          KAGAMA DIGI
        </span>
        <span className="mt-1 block font-body text-[10px] uppercase tracking-[0.16em] text-slate-500">
          Digital &amp; Inovasi
        </span>
      </span>
    </Link>
  );
}
