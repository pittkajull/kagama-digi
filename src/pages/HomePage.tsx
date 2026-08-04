import {
  AboutSection,
  MissionSection,
  ParticipationSection,
  ProgramsSection,
  SignalSection,
} from '@/sections/home/HomeSections';
import { HeroSection } from '@/sections/home/HeroSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SignalSection />
      <AboutSection />
      <MissionSection />
      <ProgramsSection />
      <ParticipationSection />
    </>
  );
}
