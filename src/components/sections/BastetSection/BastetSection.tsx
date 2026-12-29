'use client';

import { Button, Heading, Text, themeNames } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from '../sections.module.css';

/** Component families exported by @darcysm/bastet-ui 0.2.0 */
const COMPONENT_COUNT = 18;

export function BastetSection() {
  const t = useTranslations('Bastet');

  return (
    <section className={styles.band}>
      <div className={styles.bandInner}>
        <div>
          <Heading level={2} noMargin className={styles.bandTitle}>{t('title')}</Heading>
          <Text size="lg" noMargin className={styles.bandText}>{t('description')}</Text>
          <div className={styles.actions}>
            <Button asChild variant="primary" size="lg">
              <Link href="/bastet-ui">{t('cta')}</Link>
            </Button>
          </div>
        </div>
        <dl className={styles.facts}>
          <div><dt>{COMPONENT_COUNT}</dt><dd>{t('factComponents')}</dd></div>
          <div><dt>{themeNames.length}</dt><dd>{t('factThemes')}</dd></div>
          <div><dt>1</dt><dd>{t('factCode')}</dd></div>
        </dl>
      </div>
    </section>
  );
}
