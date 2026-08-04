import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function HeroCTA() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
      <Button as="link" to="/komunitas" variant="secondary" className="px-5">
        Masuk ke Ruang Ini <ArrowRight className="ml-2" size={16} aria-hidden="true" />
      </Button>
      <Link
        className="group inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-ink transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
        to="/program"
      >
        Lihat Program
        <ArrowRight
          className="transition-transform group-hover:translate-x-1"
          size={15}
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
