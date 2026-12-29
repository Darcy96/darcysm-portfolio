'use client';

import { Badge, Button, Card, CardBody, Heading, Input, Select, Text, themes } from '@darcysm/bastet-ui';
import type { BstSeedTokens } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { useThemeSwitcher } from '@/components/ThemeContext';
import { contrastRatio, isDarkColor } from '@/lib/contrast';
import { CodeBlock } from './CodeBlock';
import styles from './bastet.module.css';

const FONTS = [
  { value: "'Inter', sans-serif", label: 'Inter' },
  { value: "'Fredoka', sans-serif", label: 'Fredoka' },
  { value: "'Noto Serif', serif", label: 'Noto Serif' },
  { value: 'ui-monospace, Menlo, monospace', label: 'Monospace' },
];

const COLORS = ['colorPrimary', 'colorBgBase', 'colorTextBase'] as const;

type Seed = Pick<BstSeedTokens, (typeof COLORS)[number] | 'borderRadius' | 'fontFamily'>;

const RECIPES: Record<'terminal' | 'mango' | 'deepSea', Seed> = {
  terminal: { colorPrimary: '#0B7A35', colorBgBase: '#07130B', colorTextBase: '#B8FFCB', borderRadius: 0, fontFamily: FONTS[3].value },
  mango: { colorPrimary: '#B83200', colorBgBase: '#FFD24A', colorTextBase: '#2E1300', borderRadius: 20, fontFamily: FONTS[1].value },
  deepSea: { colorPrimary: '#C2255C', colorBgBase: '#062B3A', colorTextBase: '#E3F8FF', borderRadius: 10, fontFamily: FONTS[0].value },
};

/** Fills in what follows from the seed, so the library resolves a coherent theme. */
function toTheme(seed: Seed): BstSeedTokens {
  return { ...seed, mode: isDarkColor(seed.colorBgBase) ? 'dark' : 'light' };
}

export function ThemeStudio() {
  const t = useTranslations('Studio');
  const { activeTheme, customTheme, setCustomTheme } = useThemeSwitcher();

  // The controls always describe what the site is wearing: no local copy to sync.
  const { colorPrimary, colorBgBase, colorTextBase, borderRadius, fontFamily } = customTheme ?? themes[activeTheme];
  const seed: Seed = { colorPrimary, colorBgBase, colorTextBase, borderRadius, fontFamily };
  const update = (change: Partial<Seed>) => setCustomTheme(toTheme({ ...seed, ...change }));

  // Black Metal is the only preset whose primary buttons carry dark text.
  const onPrimary = !customTheme && activeTheme === 'black-metal' ? '#0A0A0A' : '#FFFFFF';
  const checks = [
    { key: 'text', ratio: contrastRatio(colorTextBase, colorBgBase) },
    { key: 'button', ratio: contrastRatio(onPrimary, colorPrimary) },
  ] as const;

  const code = customTheme
    ? `import { BstThemeProvider, type BstSeedTokens } from '@darcysm/bastet-ui';
import '@darcysm/bastet-ui/styles.css';

const myTheme: BstSeedTokens = ${JSON.stringify(customTheme, null, 2).replace(/^(\s+)"(\w+)":/gm, '$1$2:')};

<BstThemeProvider theme={myTheme}>
  <App />
</BstThemeProvider>`
    : `<BstThemeProvider theme="${activeTheme}">
  <App />
</BstThemeProvider>`;

  const fontOptions = FONTS.some((f) => f.value === fontFamily)
    ? FONTS
    : [{ value: fontFamily, label: t('presetFont') }, ...FONTS];

  return (
    <section className={styles.section}>
      <Heading level={2} noMargin>{t('title')}</Heading>
      <Text variant="secondary" size="lg" noMargin className={styles.lead}>{t('description')}</Text>

      <div className={styles.row}>
        {(Object.keys(RECIPES) as (keyof typeof RECIPES)[]).map((key) => (
          <Button key={key} variant="secondary" size="sm" onClick={() => setCustomTheme(toTheme(RECIPES[key]))}>
            <span className={styles.swatch} style={{ background: `linear-gradient(90deg, ${RECIPES[key].colorBgBase} 50%, ${RECIPES[key].colorPrimary} 50%)` }} />
            {t(`recipes.${key}`)}
          </Button>
        ))}
        {customTheme && (
          <Button variant="ghost" size="sm" onClick={() => setCustomTheme(null)}>{t('reset')}</Button>
        )}
      </div>

      <div className={styles.workbench}>
        <div className={styles.controls}>
          {COLORS.map((key) => (
            <label key={key} className={styles.control} htmlFor={`studio-${key}`}>
              {t(key)}
              <input
                id={`studio-${key}`}
                type="color"
                value={seed[key].toLowerCase()}
                onChange={(e) => update({ [key]: e.target.value.toUpperCase() })}
              />
            </label>
          ))}
          <label className={styles.control} htmlFor="studio-radius">
            {t('radius', { value: borderRadius })}
            <input
              id="studio-radius"
              type="range"
              min={0}
              max={28}
              value={borderRadius}
              onChange={(e) => update({ borderRadius: Number(e.target.value) })}
            />
          </label>
          <Select
            id="studio-font"
            label={t('font')}
            options={fontOptions}
            value={fontFamily}
            onValueChange={(value) => update({ fontFamily: value })}
          />
          <ul className={styles.checks}>
            {checks.map(({ key, ratio }) => (
              <li key={key}>
                <span>{t(`checks.${key}`)}</span>
                <strong>{ratio.toFixed(1)}:1</strong>
                <span>{ratio >= 4.5 ? t('pass') : t('fail')}</span>
              </li>
            ))}
          </ul>
        </div>

        <Card>
          <CardBody>
            <div className={styles.sample}>
              <div className={styles.row} style={{ marginTop: 0 }}>
                <Badge>{t('sample.badge')}</Badge>
                <Badge variant="outline">{t('sample.badge2')}</Badge>
              </div>
              <Heading level={3} noMargin>{t('sample.title')}</Heading>
              <Text variant="secondary" noMargin>{t('sample.text')}</Text>
              <Input id="studio-sample" label={t('sample.label')} placeholder={t('sample.placeholder')} />
              <div className={styles.row} style={{ marginTop: 0 }}>
                <Button variant="primary">{t('sample.primary')}</Button>
                <Button variant="secondary">{t('sample.secondary')}</Button>
                <Button variant="ghost">{t('sample.ghost')}</Button>
              </div>
            </div>
          </CardBody>
        </Card>

        <CodeBlock code={code} copyable />
      </div>
    </section>
  );
}
