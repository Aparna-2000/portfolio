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

const flatten = (value: object, prefix = ''): [string, string][] =>
  Object.entries(value).flatMap(([key, item]) =>
    typeof item === 'string' ? [[prefix + key, item]] : flatten(item, `${prefix}${key}.`),
  );
const placeholders = (text = '') => (text.match(/{{\w+}}/g) ?? []).sort();

describe.each([
  ['common', enCommon, jaCommon],
  ['vms', enVms, jaVms],
])('%s translations', (_namespace, english, japanese) => {
  it('has no empty text', () => {
    for (const [, text] of [...flatten(english), ...flatten(japanese)]) expect(text.trim()).not.toBe('');
  });

  it('keeps the same placeholders in both languages', () => {
    const translated = new Map(flatten(japanese));
    for (const [key, text] of flatten(english)) {
      expect([key, placeholders(translated.get(key))]).toEqual([key, placeholders(text)]);
    }
  });
});

it.each([
  ['English common', enCommon],
  ['English vms', enVms],
  ['Japanese common', jaCommon],
  ['Japanese vms', jaVms],
])('writes every %s key as a CONSTANT', (_file, resource) => {
  const wrong = flatten(resource)
    .flatMap(([path]) => path.split('.'))
    .filter((key) => !/^[A-Z][A-Z0-9_]*$/.test(key));

  expect(wrong).toEqual([]);
});
