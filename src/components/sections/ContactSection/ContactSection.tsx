'use client';

import { useTranslations } from 'next-intl';
import { Section, Split, Text, Input, Textarea, Select, Button, CopyPill } from '@darcysm/bastet-ui';
import { useContactForm } from './useContactForm';

// ─── ContactSection ───────────────────────────────────────────

export function ContactSection() {
  const t = useTranslations('Contact');
  const {
    register,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    subjectOptions,
    resolveError,
    handleCopyEmail,
  } = useContactForm();

  return (
    <Section id="contact" title={t('title')} description={t('description')} align="center" maxWidth={768}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Split align="start" style={{ gap: 20 }}>
            <Input
              label={t('fields.name')}
              placeholder={t('placeholders.name')}
              error={resolveError(errors.name?.message)}
              {...register('name')}
            />
            <Input
              label={t('fields.email')}
              placeholder={t('placeholders.email')}
              type="email"
              error={resolveError(errors.email?.message)}
              {...register('email')}
            />
          </Split>

          <div style={{ marginTop: '20px' }}>
            <Select
              label={t('fields.subject')}
              placeholder={t('placeholders.subject')}
              options={subjectOptions}
              error={resolveError(errors.subject?.message)}
              {...register('subject')}
            />
          </div>

          <div style={{ marginTop: '20px' }}>
            <Textarea
              label={t('fields.message')}
              placeholder={t('placeholders.message')}
              rows={5}
              error={resolveError(errors.message?.message)}
              {...register('message')}
            />
          </div>

          <div style={{ marginTop: '28px' }}>
            <Button
              variant="primary"
              size="lg"
              htmlType="submit"
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting ? t('sending') : t('submit')}
            </Button>
          </div>
        </form>

        {/* Alternative Contact Divider */}
        <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color, var(--bst-border))' }} />
          <Text inline variant="secondary" size="sm" weight="medium">
            {t('or')}
          </Text>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color, var(--bst-border))' }} />
        </div>

        {/* Copy Email Pill */}
        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
          <CopyPill 
            value="darcysolarte@gmail.com" 
            onCopy={handleCopyEmail}
          />
        </div>
    </Section>
  );
}
