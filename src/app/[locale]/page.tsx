import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { BastetSection } from '@/components/sections/BastetSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BastetSection />
      <WorkSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
