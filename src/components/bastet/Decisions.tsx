'use client';

import { Heading, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { CodeBlock } from './CodeBlock';
import styles from './bastet.module.css';

/** Excerpts from the bastet-ui source. */
const DECISIONS = [
  {
    id: 'engine',
    code: `export const orientalTheme = resolveTokens({
  mode: 'light',
  colorPrimary: '#FA541C',
  colorBgBase: '#FFF5EB',
  borderRadius: 4,
  fontFamily: "'Noto Serif', Georgia, serif",
  // …
});`,
  },
  {
    id: 'portals',
    code: `const { themeName, token } = useBstTheme();
const portalStyle = buildBstCssVars(token);

<Dialog.Portal>
  <Dialog.Overlay
    data-theme={themeName}
    style={portalStyle}
  />
</Dialog.Portal>`,
  },
  {
    id: 'motion',
    code: `@media (prefers-reduced-motion: reduce) {
  [data-bst-reduce-motion="auto"] * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
  },
] as const;

export function Decisions() {
  const t = useTranslations('Decisions');

  return (
    <section className={styles.section}>
      <Heading level={2} noMargin>{t('title')}</Heading>
      {DECISIONS.map(({ id, code }) => (
        <article key={id} className={styles.decision}>
          <div>
            <Heading level={3} noMargin>{t(`${id}.title`)}</Heading>
            <Text noMargin className={styles.lead}>{t(`${id}.problem`)}</Text>
            <Text noMargin className={styles.lead}>{t(`${id}.decision`)}</Text>
          </div>
          <CodeBlock code={code} />
        </article>
      ))}
    </section>
  );
}
