import { motion, useReducedMotion } from 'framer-motion';
import { HeroCaption } from './HeroCaption';

const documentaryImage =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85';

export function HeroImage() {
  const reducedMotion = useReducedMotion();

  return (
    <figure className="relative lg:col-span-5 lg:col-start-8 lg:mt-24">
      <motion.div
        className="overflow-hidden bg-slate-200"
        initial={reducedMotion ? undefined : { opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
        animate={reducedMotion ? undefined : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
        transition={{ delay: 0.45, duration: 1.05, ease: 'easeOut' }}
      >
        <img
          className="aspect-[3/4] w-full object-cover object-[58%_45%]"
          src={documentaryImage}
          alt="Sekelompok profesional berdiskusi bersama di sebuah ruang kerja"
          width="1400"
          height="1867"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>
      <HeroCaption
        location="Yogyakarta"
        organization="Kagama Digitama"
        discipline="Digital & Inovasi"
      />
    </figure>
  );
}
