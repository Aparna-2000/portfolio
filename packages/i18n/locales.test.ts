import enCommon from './locales/en/common.json';
import enVms from './locales/en/vms.json';
import jaCommon from './locales/ja/common.json';
import jaVms from './locales/ja/vms.json';

const keysOf = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' ? keysOf(child, `${prefix}${key}.`) : [`${prefix}${key}`],
  );

it.each([
  ['common', enCommon, jaCommon],
  ['vms', enVms, jaVms],
])('has the same %s keys in English and Japanese', (_namespace, english, japanese) => {
  expect(keysOf(japanese).sort()).toEqual(keysOf(english).sort());
});
