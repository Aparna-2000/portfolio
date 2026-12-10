/** Expected text for tests, read from the same files the screens use. */
export { default as TEXT } from './locales/en/common.json';
export { default as VM_TEXT } from './locales/en/vms.json';
export { default as JA_TEXT } from './locales/ja/common.json';
export { default as JA_VM_TEXT } from './locales/ja/vms.json';

/** Fills placeholders such as {{name}}. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(values[key]));
