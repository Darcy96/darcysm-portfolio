'use client';

import { ExperienceTimeline, Heading } from '@darcysm/bastet-ui';
import { useExperienceSection } from './useExperienceSection';

export function ExperienceSection() {
  const { t, experienceItems } = useExperienceSection();

  return (
    <section id="experience" style={{ padding: '56px 24px', scrollMarginTop: '80px' }}>
      <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
        <Heading level={2}>
          {t('title')}
        </Heading>


        <ExperienceTimeline items={experienceItems} />
      </div>
    </section>
  );
}
