'use client';

import { Heading, Section, Split, Stack, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { CodeBlock } from './CodeBlock';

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
    <Section title={t('title')}>
      <Stack gap={56}>
        {DECISIONS.map(({ id, code }) => (
          <Split key={id}>
            <Stack gap={12}>
              <Heading level={3} noMargin>{t(`${id}.title`)}</Heading>
              <Text noMargin>{t(`${id}.problem`)}</Text>
              <Text noMargin>{t(`${id}.decision`)}</Text>
            </Stack>
            <CodeBlock code={code} />
          </Split>
        ))}
      </Stack>
    </Section>
  );
}
