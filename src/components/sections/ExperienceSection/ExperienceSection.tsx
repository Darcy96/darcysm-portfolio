'use client';

import { ExperienceTimeline, Section } from '@darcysm/bastet-ui';
import { useExperienceSection } from './useExperienceSection';

export function ExperienceSection() {
  const { t, experienceItems } = useExperienceSection();

  return (
    <Section id="experience" title={t('title')}>
      <ExperienceTimeline items={experienceItems} />
    </Section>
  );
}
