import { validateName } from '../validation';

describe('validateName', () => {
  it.each(['', 'ab', '1abc', 'Has Space'])('rejects the format of "%s"', (name) => {
    expect(validateName(name, [])).toBe('format');
  });
  it('rejects a duplicate', () => expect(validateName('web-one', ['web-one'])).toBe('duplicate'));
  it('accepts a valid name', () => expect(validateName('web-two', ['web-one'])).toBeNull());
});

describe('validateName at the length limits', () => {
  it.each([
    ['abc', null],
    ['a'.repeat(30), null],
    ['a'.repeat(31), 'format'],
    ['-abc', 'format'],
    ['web_one', 'format'],
    [' web ', 'format'],
  ])('treats "%s" as %s', (name, expected) => {
    expect(validateName(name, [])).toBe(expected);
  });
});
