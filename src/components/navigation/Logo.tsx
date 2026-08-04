import { Link } from 'react-router-dom';

export function Logo() {
  return (
    <Link className="group inline-flex items-center" to="/" aria-label="Kagama Digitama beranda">
      <span className="leading-none">
        <span className="block font-heading text-base font-semibold tracking-[0.24em] transition-colors group-hover:text-brand-primary">
          KAGAMA
        </span>
        <span className="mt-1 block font-body text-[11px] uppercase tracking-[0.22em] text-slate-500">
          Digitama
        </span>
      </span>
    </Link>
  );
}
