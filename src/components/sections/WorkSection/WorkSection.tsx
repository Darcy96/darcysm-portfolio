'use client';

import type { ReactNode } from 'react';
import { Badge, Heading, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { AtomicVisual, CredentialVisual, TenantVisual } from './visuals';
import styles from '../sections.module.css';

const CASES: { id: 'tenant' | 'editor' | 'atomic'; stack: string[]; visual: ReactNode }[] = [
  { id: 'tenant', stack: ['Next.js 14', 'Middleware', 'React Query', 'GraphQL'], visual: <TenantVisual /> },
  { id: 'editor', stack: ['React', 'TypeScript', 'react-grid-layout'], visual: <CredentialVisual /> },
  { id: 'atomic', stack: ['Atomic Design', 'TypeScript', 'Jotai', 'Material UI'], visual: <AtomicVisual /> },
];

export function WorkSection() {
  const t = useTranslations('Work');

  return (
    <section id="work" className={styles.section}>
      <Heading level={2} noMargin>{t('title')}</Heading>
      <Text variant="secondary" size="lg" noMargin className={styles.lead}>{t('description')}</Text>

      {CASES.map(({ id, stack, visual }) => (
        <article key={id} className={styles.case}>
          <div className={styles.visual} aria-hidden="true">{visual}</div>
          <div>
            <Text variant="secondary" size="sm" noMargin>{t(`${id}.company`)}</Text>
            <Heading level={3} noMargin>{t(`${id}.title`)}</Heading>
            <dl>
              <div><dt>{t('challenge')}</dt><dd>{t(`${id}.challenge`)}</dd></div>
              <div><dt>{t('solution')}</dt><dd>{t(`${id}.solution`)}</dd></div>
            </dl>
            <div className={styles.stack}>
              {stack.map((item) => <Badge key={item} variant="solid" color="default">{item}</Badge>)}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
