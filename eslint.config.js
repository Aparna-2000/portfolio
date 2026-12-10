const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const hooks = require('eslint-plugin-react-hooks');
const i18next = require('eslint-plugin-i18next');

module.exports = tseslint.config(
  { ignores: ['**/dist/**', 'coverage/**', '**/mockServiceWorker.js', '**/webpack.config.js', 'cypress/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ['**/*.{ts,tsx}'], plugins: { 'react-hooks': hooks }, rules: hooks.configs.recommended.rules },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'variable', format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
        { selector: 'function', format: ['camelCase', 'PascalCase'] },
        { selector: 'parameter', format: ['camelCase'], leadingUnderscore: 'allow' },
        { selector: 'typeLike', format: ['PascalCase'] },
      ],
    },
  },
  // Module control: import only what is used, and keep the host and remote independent.
  {
    files: ['apps/**/*.{ts,tsx}', 'packages/**/*.ts'],
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      'no-restricted-imports': [
        'error',
        {
          paths: ['@mui/material', '@mui/icons-material'].map((name) => ({
            name,
            message: 'Import the single module, for example @mui/material/Button.',
          })),
          patterns: [
            {
              group: ['**/apps/**', '../../shell/**', '../../vms/**', '../../../shell/**', '../../../vms/**'],
              message: 'Apps share code only through packages or Module Federation.',
            },
          ],
        },
      ],
    },
  },
  // Declaration files describe remote modules and need inline import() types.
  { files: ['**/*.d.ts'], rules: { '@typescript-eslint/consistent-type-imports': 'off' } },
  // Screens get their text from useText or useVmText, never from translation keys.
  {
    files: ['apps/**/*.{ts,tsx}'],
    ignores: ['**/*.test.{ts,tsx}', '**/__tests__/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "ImportDeclaration[source.value='react-i18next']",
          message: 'Use useText or useVmText from @portfolio/i18n.',
        },
      ],
    },
  },
  // Fails the build if visible text is written directly in a component.
  {
    files: ['apps/**/*.tsx'],
    ignores: ['**/*.test.tsx'],
    plugins: { i18next },
    rules: { 'i18next/no-literal-string': ['error', { mode: 'jsx-text-only' }] },
  },
);
