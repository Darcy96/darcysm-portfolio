'use client';

import { Button, Section, Split, Stack, StatList, Text, Heading, themeNames } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

/** Component families exported by @darcysm/bastet-ui 0.3.0 */
const COMPONENT_COUNT = 27;

export function BastetSection() {
  const t = useTranslations('Bastet');

  return (
    <Section tone="inverted">
      <Split ratio="wide-start">
        <Stack gap={20}>
          <Heading level={2} noMargin>{t('title')}</Heading>
          <Text size="lg" noMargin>{t('description')}</Text>
          <div>
            <Button asChild variant="primary" size="lg">
              <Link href="/bastet-ui">{t('cta')}</Link>
            </Button>
          </div>
        </Stack>
        <StatList
          items={[
            { value: COMPONENT_COUNT, label: t('factComponents') },
            { value: themeNames.length, label: t('factThemes') },
            { value: 1, label: t('factCode') },
          ]}
        />
      </Split>
    </Section>
  );
}
