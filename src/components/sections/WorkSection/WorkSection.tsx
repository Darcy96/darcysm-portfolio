'use client';

import type { ReactNode } from 'react';
import { Badge, Heading, Section, Split, Stack, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { AtomicVisual, CredentialVisual, TenantVisual } from './visuals';
import styles from './visuals.module.css';

const CASES: { id: 'tenant' | 'editor' | 'atomic'; stack: string[]; visual: ReactNode }[] = [
  { id: 'tenant', stack: ['Next.js 14', 'Middleware', 'React Query', 'GraphQL'], visual: <TenantVisual /> },
  { id: 'editor', stack: ['React', 'TypeScript', 'react-grid-layout'], visual: <CredentialVisual /> },
  { id: 'atomic', stack: ['Atomic Design', 'TypeScript', 'Jotai', 'Material UI'], visual: <AtomicVisual /> },
];

export function WorkSection() {
  const t = useTranslations('Work');

  return (
    <Section id="work" title={t('title')} description={t('description')}>
      <Stack gap={64}>
        {CASES.map(({ id, stack, visual }, index) => (
          <Split key={id} ratio={index % 2 ? 'wide-start' : 'wide-end'} reverse={index % 2 === 1}>
            <div className={styles.frame} aria-hidden="true">{visual}</div>
            <Stack gap={14}>
              <div>
                <Text variant="secondary" size="sm" noMargin>{t(`${id}.company`)}</Text>
                <Heading level={3} noMargin>{t(`${id}.title`)}</Heading>
              </div>
              {(['challenge', 'solution'] as const).map((part) => (
                <div key={part}>
                  <Text weight="bold" noMargin>{t(part)}</Text>
                  <Text variant="secondary" noMargin>{t(`${id}.${part}`)}</Text>
                </div>
              ))}
              <Stack direction="row" gap={8}>
                {stack.map((item) => <Badge key={item} color="default">{item}</Badge>)}
              </Stack>
            </Stack>
          </Split>
        ))}
      </Stack>
    </Section>
  );
}
