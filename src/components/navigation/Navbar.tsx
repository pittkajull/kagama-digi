import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Logo';

const links = [
  { label: 'About', to: '/tentang' },
  { label: 'Programs', to: '/program' },
  { label: 'Community', to: '/komunitas' },
  { label: 'Contact', to: '/kontak' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <motion.header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${isHome ? 'border-white/10 bg-[#0a0f12]/90' : 'border-ink/10 bg-white/70'}`}
      initial={reducedMotion ? undefined : { opacity: 0, y: -12 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="mx-auto flex h-14 max-w-wide items-center justify-between px-5 sm:px-8 lg:px-16">
        <Logo inverse={isHome} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-body text-xs transition-colors ${isActive ? 'font-semibold text-brand-primary' : isHome ? 'text-white/65 hover:text-brand-accent' : 'text-slate-600 hover:text-brand-primary'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${isHome ? 'border-white/20 text-white hover:border-brand-accent hover:text-brand-accent' : 'border-ink/15 text-ink hover:border-brand-primary hover:text-brand-primary'}`}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <motion.nav
          className={`border-t px-5 py-6 lg:hidden ${isHome ? 'border-white/10 bg-[#0a0f12]' : 'border-ink/10 bg-white'}`}
          aria-label="Mobile navigation"
          initial={reducedMotion ? undefined : { opacity: 0, height: 0 }}
          animate={reducedMotion ? undefined : { opacity: 1, height: 'auto' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="mx-auto flex max-w-wide flex-col gap-1 sm:px-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`border-b py-4 font-heading text-2xl ${isHome ? 'border-white/10 text-white hover:text-brand-accent' : 'border-ink/10 text-ink hover:text-brand-primary'}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
}
