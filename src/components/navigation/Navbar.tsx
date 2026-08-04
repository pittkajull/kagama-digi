import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  { label: 'Tentang', to: '/tentang' },
  { label: 'Program', to: '/program' },
  { label: 'Komunitas', to: '/komunitas' },
  { label: 'Kontak', to: '/kontak' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-primary/10 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-wide items-center justify-between px-5 sm:px-8 lg:px-16">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-body text-sm transition-colors ${isActive ? 'font-semibold text-brand-primary' : 'text-slate-600 hover:text-brand-primary'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            className="rounded-full bg-brand-primary px-5 py-3 font-heading text-xs font-semibold text-white transition hover:bg-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
            to="/komunitas"
          >
            Gabung Komunitas
          </Link>
        </nav>
        <button
          className="grid size-11 place-items-center rounded-full border border-brand-primary/20 text-ink lg:hidden"
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav
          className="border-t border-brand-primary/10 bg-white px-5 py-6 lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="mx-auto flex max-w-wide flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-4 font-heading text-lg font-semibold text-ink hover:bg-surface-soft hover:text-brand-primary"
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              className="mt-3 rounded-full bg-brand-primary px-5 py-4 text-center font-heading text-sm font-semibold text-white"
              to="/komunitas"
              onClick={() => setOpen(false)}
            >
              Gabung Komunitas
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
