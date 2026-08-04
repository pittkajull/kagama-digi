import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
          404 / Tidak ditemukan
        </p>
        <h1 className="mt-7 font-display text-8xl leading-none">Wrong turn.</h1>
        <p className="mx-auto mt-6 max-w-md font-body text-sm leading-7 text-slate-300">
          Halaman yang kamu cari tidak tersedia atau sudah berpindah.
        </p>
        <Link
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 font-heading text-sm font-semibold text-ink"
          to="/"
        >
          Kembali ke beranda <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  );
}
