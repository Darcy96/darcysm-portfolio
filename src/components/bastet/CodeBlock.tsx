'use client';

import { Button, useToast } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import styles from './bastet.module.css';

export function CodeBlock({ code, copyable = false }: { code: string; copyable?: boolean }) {
  const t = useTranslations('Studio');
  const toast = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(t('copied'));
    } catch {
      toast.error(t('copyFailed'));
    }
  };

  return (
    <div className={styles.code}>
      {/* Focusable so keyboard users can scroll long lines */}
      <pre tabIndex={0}><code>{code}</code></pre>
      {copyable && <Button size="sm" variant="secondary" onClick={copy}>{t('copy')}</Button>}
    </div>
  );
}
