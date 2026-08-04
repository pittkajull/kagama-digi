import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const chapters = [
  { id: 'opening-title', label: 'Open' },
  { id: 'recognition', label: 'Meet' },
  { id: 'gathering', label: 'Gather' },
  { id: 'reflection-title', label: 'Meaning' },
  { id: 'movement-title', label: 'Move' },
  { id: 'evidence-title', label: 'Proof' },
  { id: 'invitation-title', label: 'Join' },
  { id: 'return-title', label: 'Return' },
];

export function ChapterRail() {
  const reducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), {
    stiffness: 100,
    damping: 30,
    mass: 0.2,
  });

  useEffect(() => {
    const elements = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveChapter(visible.target.id);
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="pointer-events-auto relative flex flex-col items-end gap-3">
        <div className="absolute right-[3px] top-1 h-[calc(100%-0.5rem)] w-px bg-white/20" />
        <motion.div
          className="absolute right-[3px] top-1 h-0.5 w-px origin-top bg-brand-accent"
          style={{ height: progress }}
          transition={reducedMotion ? { duration: 0 } : undefined}
        />
        {chapters.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <a
              key={chapter.id}
              className="group relative flex h-4 items-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60"
              href={`#${chapter.id}`}
              aria-label={`Go to ${chapter.label}`}
            >
              <span
                className={`order-2 font-heading text-[9px] uppercase tracking-[0.16em] transition-all duration-300 ${isActive ? 'translate-x-0 text-brand-accent opacity-100' : 'translate-x-2 text-white/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`}
              >
                {chapter.label}
              </span>
              <span
                className={`relative z-10 order-1 block size-2 rounded-full border transition-all duration-300 ${isActive ? 'scale-125 border-brand-accent bg-brand-accent' : 'border-white/50 bg-[#0a0f12] group-hover:border-brand-accent'}`}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
