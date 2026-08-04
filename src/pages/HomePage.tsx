import {
  AboutSection,
  MissionSection,
  ProgramsSection,
  CtaSection,
} from '@/sections/home/HomeSections';
import { HeroSection } from '@/sections/home/HeroSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ProgramsSection />
      <CtaSection />
    </>
  );
}
