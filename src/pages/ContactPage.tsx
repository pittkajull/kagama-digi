import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter.'),
  email: z.string().email('Gunakan alamat email yang valid.'),
  message: z.string().min(20, 'Ceritakan kebutuhanmu minimal 20 karakter.'),
});
type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const onSubmit = async (_values: ContactValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(true);
    reset();
  };

  return (
    <div>
      <section className="bg-surface-soft">
        <div className="mx-auto max-w-wide px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
            Kontak &amp; Kolaborasi
          </p>
          <h1 className="mt-8 max-w-5xl font-display text-7xl leading-[0.82] sm:text-[9rem]">
            Start a<br />
            <span className="text-brand-primary">conversation.</span>
          </h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-content gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-0 lg:py-32">
        <div>
          <h2 className="font-display text-6xl leading-[0.88]">
            Bring a question,
            <br />a project,
            <br />
            or a point of view.
          </h2>
          <div className="mt-12 flex flex-col gap-6 font-body text-sm text-slate-600">
            <p className="flex gap-3">
              <Mail className="shrink-0 text-brand-primary" size={19} /> kagamadigi@ugm.ac.id
            </p>
            <p className="flex gap-3">
              <MapPin className="shrink-0 text-brand-primary" size={19} /> Yogyakarta, Indonesia
            </p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-ink p-7 text-white sm:p-10">
          <h2 className="font-heading text-2xl font-semibold">Ceritakan kebutuhanmu</h2>
          {submitted ? (
            <div className="mt-10 border border-brand-accent/50 bg-brand-primary/20 p-5">
              <p className="font-body text-sm leading-7">
                Pesanmu sudah tercatat. Tim Kagama Digi akan menghubungi kamu melalui email.
              </p>
              <button
                className="mt-4 font-heading text-sm font-semibold text-brand-accent underline"
                type="button"
                onClick={() => setSubmitted(false)}
              >
                Kirim pesan lain
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className="block">
                <span className="font-heading text-sm font-semibold">Nama</span>
                <input
                  className="mt-2 w-full rounded-xl border-white/15 bg-white/10 px-4 py-3 font-body text-sm text-white placeholder:text-slate-400 focus:border-brand-accent focus:ring-brand-accent"
                  placeholder="Nama lengkap"
                  {...register('name')}
                />
                {errors.name && (
                  <span className="mt-2 block font-body text-xs text-brand-accent">
                    {errors.name.message}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="font-heading text-sm font-semibold">Email</span>
                <input
                  className="mt-2 w-full rounded-xl border-white/15 bg-white/10 px-4 py-3 font-body text-sm text-white placeholder:text-slate-400 focus:border-brand-accent focus:ring-brand-accent"
                  type="email"
                  placeholder="nama@email.com"
                  {...register('email')}
                />
                {errors.email && (
                  <span className="mt-2 block font-body text-xs text-brand-accent">
                    {errors.email.message}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="font-heading text-sm font-semibold">Pesan</span>
                <textarea
                  className="mt-2 min-h-36 w-full rounded-xl border-white/15 bg-white/10 px-4 py-3 font-body text-sm text-white placeholder:text-slate-400 focus:border-brand-accent focus:ring-brand-accent"
                  placeholder="Apa yang ingin kamu bangun bersama Kagama Digi?"
                  {...register('message')}
                />
                {errors.message && (
                  <span className="mt-2 block font-body text-xs text-brand-accent">
                    {errors.message.message}
                  </span>
                )}
              </label>
              <Button className="w-full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Mengirim...' : 'Kirim pesan'}{' '}
                <ArrowUpRight className="ml-2 inline" size={16} />
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
