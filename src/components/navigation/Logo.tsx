import { Link } from 'react-router-dom';

type LogoProps = {
  inverse?: boolean;
};

export function Logo({ inverse = false }: LogoProps) {
  return (
    <Link className="group inline-flex items-center" to="/" aria-label="Kagama Digitama beranda">
      <span className="leading-none">
        <span
          className={`block font-heading text-base font-semibold tracking-[0.24em] transition-colors ${inverse ? 'text-white group-hover:text-brand-accent' : 'group-hover:text-brand-primary'}`}
        >
          KAGAMA
        </span>
        <span
          className={`mt-1 block font-body text-[11px] uppercase tracking-[0.22em] ${inverse ? 'text-white/55' : 'text-slate-500'}`}
        >
          Digitama
        </span>
      </span>
    </Link>
  );
}
