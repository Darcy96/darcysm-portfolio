'use client';

import { CodeBlock as BastetCodeBlock, useToast } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';

/** Bastet UI's CodeBlock with this site's translated copy feedback. */
export function CodeBlock({ code, copyable = false }: { code: string; copyable?: boolean }) {
  const t = useTranslations('Studio');
  const toast = useToast();

  return (
    <BastetCodeBlock
      code={code}
      copyable={copyable}
      copyLabel={t('copy')}
      onCopy={() => toast.success(t('copied'))}
      onCopyError={() => toast.error(t('copyFailed'))}
    />
  );
}
