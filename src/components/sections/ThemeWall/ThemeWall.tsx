'use client';

import { Badge, Button, Card, CardBody, ExpandingPanels, Heading, Input, Stack, Text, themeNames, themes, useToast } from '@darcysm/bastet-ui';
import type { ThemeName } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { useThemeSwitcher } from '@/components/ThemeContext';
import { THEME_ART } from './art';
import styles from './ThemeWall.module.css';

/**
 * Every Bastet UI theme as a door. Opening one re-themes the entire site,
 * and the open panel shows the same live components wearing it.
 */
export function ThemeWall() {
  const t = useTranslations('Wall');
  const { activeTheme, customTheme, setTheme } = useThemeSwitcher();
  const toast = useToast();

  const items = themeNames.map((name) => {
    const token = themes[name];
    const art = THEME_ART[name];

    return {
      id: name,
      label: t(`themes.${name}.name`),
      background: art.sky,
      labelStyle: {
        fontFamily: token.fontFamily,
        background: token.colorBgBase,
        color: token.colorTextBase,
        borderRadius: token.borderRadius,
      },
      art: (
        <svg className={styles.art} viewBox="0 0 600 500" preserveAspectRatio="xMidYMax slice">
          {art.scene}
        </svg>
      ),
      content: (
        // Opaque: some themes use translucent cards, and this one sits on artwork
        <Card style={{ background: 'var(--bst-bg-container)' }}>
          <CardBody>
            <Stack gap={12}>
              <div><Badge size="sm">{t('badge')}</Badge></div>
              <Heading level={2} noMargin style={{ fontSize: '1.35rem' }}>{t(`themes.${name}.name`)}</Heading>
              <Text size="sm" variant="secondary" noMargin>{t(`themes.${name}.description`)}</Text>
              <Input id="wall-demo-input" aria-label={t('inputLabel')} placeholder={t('placeholder')} />
              <Stack direction="row" gap={8}>
                <Button variant="primary" size="sm" onClick={() => toast.success(t('toast'))}>{t('primary')}</Button>
                <Button variant="secondary" size="sm" onClick={() => toast.info(t('toast'))}>{t('secondary')}</Button>
              </Stack>
            </Stack>
          </CardBody>
        </Card>
      ),
    };
  });

  return (
    <ExpandingPanels
      aria-label={t('label')}
      items={items}
      value={customTheme ? undefined : activeTheme}
      onValueChange={(id) => setTheme(id as ThemeName)}
    />
  );
}
