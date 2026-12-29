'use client';

import { Badge, Button, Card, CardBody, Heading, Input, Text, themeNames, themes, useToast } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { useThemeSwitcher } from '@/components/ThemeContext';
import { THEME_ART } from './art';
import styles from './ThemeWall.module.css';

/**
 * ThemeWall
 *
 * Every Bastet UI theme as a door. Opening one re-themes the entire site,
 * and the open panel shows the same live components wearing it.
 */
export function ThemeWall() {
  const t = useTranslations('Wall');
  const { activeTheme, customTheme, setTheme } = useThemeSwitcher();
  const toast = useToast();

  return (
    <div className={styles.wall} role="group" aria-label={t('label')}>
      {themeNames.map((name) => {
        const active = !customTheme && name === activeTheme;
        const token = themes[name];
        const art = THEME_ART[name];

        return (
          <div
            key={name}
            className={`${styles.panel} ${active ? styles.active : ''}`}
            style={{ backgroundColor: art.sky, color: token.colorTextBase }}
          >
            <svg
              className={styles.art}
              viewBox="0 0 600 500"
              preserveAspectRatio="xMidYMax slice"
              aria-hidden="true"
            >
              {art.scene}
            </svg>

            <button
              type="button"
              className={styles.door}
              aria-pressed={active}
              onClick={() => setTheme(name)}
            >
              <span
                className={styles.name}
                style={{
                  fontFamily: token.fontFamily,
                  backgroundColor: token.colorBgBase,
                  color: token.colorTextBase,
                  borderRadius: token.borderRadius,
                }}
              >
                {t(`themes.${name}.name`)}
              </span>
            </button>

            {active && (
              <div className={styles.demo}>
                {/* Opaque: some themes use translucent cards, and this one sits on artwork */}
                <Card style={{ background: 'var(--bst-bg-container)' }}>
                  <CardBody>
                    <Badge size="sm">{t('badge')}</Badge>
                    <Heading level={2} noMargin style={{ fontSize: '1.35rem', margin: '12px 0 6px' }}>
                      {t(`themes.${name}.name`)}
                    </Heading>
                    <Text size="sm" variant="secondary" noMargin>
                      {t(`themes.${name}.description`)}
                    </Text>
                    <div className={styles.field}>
                      <Input id="wall-demo-input" aria-label={t('inputLabel')} placeholder={t('placeholder')} />
                    </div>
                    <div className={styles.actions}>
                      <Button variant="primary" size="sm" onClick={() => toast.success(t('toast'))}>
                        {t('primary')}
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => toast.info(t('toast'))}>
                        {t('secondary')}
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
