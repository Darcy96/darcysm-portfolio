'use client';

import { useState, type ReactNode } from 'react';
import { Badge, Button, Card, CardBody, Input, Section, Select, Split, Stack, Switch } from '@darcysm/bastet-ui';
import type { BadgeProps, ButtonProps } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { CodeBlock } from './CodeBlock';
import styles from './bastet.module.css';

type Value = string | boolean;
type Values = Record<string, Value>;

interface Entry {
  /** Each prop maps to its options (select) or to `false` (switch, off by default). */
  props: Record<string, string[] | false>;
  defaults: Values;
  children?: string;
  render: (values: Values) => ReactNode;
}

const ENTRIES: Record<string, Entry> = {
  Button: {
    props: { variant: ['primary', 'secondary', 'ghost', 'danger'], size: ['sm', 'md', 'lg'], fullWidth: false, disabled: false },
    defaults: { variant: 'primary', size: 'lg' },
    children: 'Bastet',
    render: (v) => <Button {...(v as Partial<ButtonProps>)}>Bastet</Button>,
  },
  Badge: {
    props: { variant: ['solid', 'outline', 'ghost'], color: ['primary', 'success', 'warning', 'error', 'info', 'default'], size: ['sm', 'md', 'lg'] },
    defaults: { variant: 'solid', color: 'success', size: 'lg' },
    children: 'Bastet',
    render: (v) => <Badge {...(v as Partial<BadgeProps>)}>Bastet</Badge>,
  },
  Input: {
    props: { type: ['text', 'email', 'password'], error: ['', 'Required'], disabled: false },
    defaults: { type: 'email', error: '', label: 'Email' },
    render: (v) => <Input id="playground-input" {...v} />,
  },
  Card: {
    props: { hoverable: false },
    defaults: { hoverable: true },
    children: '<CardBody>Bastet</CardBody>',
    render: (v) => <Card {...v}><CardBody>Bastet</CardBody></Card>,
  },
};

function toJsx(name: string, values: Values, children?: string): string {
  const props = Object.entries(values)
    .filter(([, value]) => value !== false && value !== '')
    .map(([key, value]) => (value === true ? key : `${key}="${value}"`));
  const open = [name, ...props].join(' ');
  return children ? `<${open}>\n  ${children}\n</${name}>` : `<${open} />`;
}

export function Playground() {
  const t = useTranslations('Playground');
  const [name, setName] = useState('Button');
  const [values, setValues] = useState<Values>(ENTRIES.Button.defaults);
  const entry = ENTRIES[name];

  const choose = (next: string) => {
    setName(next);
    setValues(ENTRIES[next].defaults);
  };
  const set = (key: string, value: Value) => setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <Section title={t('title')} description={t('description')}>
      <Stack gap={24}>
        <Stack direction="row" gap={10} role="group" aria-label={t('choose')}>
          {Object.keys(ENTRIES).map((key) => (
            <Button
              key={key}
              size="sm"
              variant={key === name ? 'primary' : 'secondary'}
              aria-pressed={key === name}
              onClick={() => choose(key)}
            >
              {key}
            </Button>
          ))}
        </Stack>

        <Split ratio="sidebar" align="start">
          <Stack gap={14}>
            {Object.entries(entry.props).map(([key, options]) =>
              options ? (
                <Select
                  key={`${name}-${key}`}
                  id={`playground-${key}`}
                  label={key}
                  // Radix Select reserves the empty string, so "no value" travels as "none"
                  options={options.map((o) => ({ value: o || 'none', label: o || t('none') }))}
                  value={(values[key] as string) || 'none'}
                  onValueChange={(value) => set(key, value === 'none' ? '' : value)}
                />
              ) : (
                <Switch
                  key={`${name}-${key}`}
                  id={`playground-${key}`}
                  label={key}
                  checked={Boolean(values[key])}
                  onChange={(e) => set(key, e.target.checked)}
                />
              ),
            )}
          </Stack>
          <div className={styles.stage}><div>{entry.render(values)}</div></div>
        </Split>
        <CodeBlock code={toJsx(name, values, entry.children)} copyable />
      </Stack>
    </Section>
  );
}
