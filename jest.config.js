module.exports = {
  testTimeout: 20_000,
  // The build fails if any of these drop below 90%.
  collectCoverageFrom: [
    'apps/*/src/**/*.{ts,tsx}',
    'packages/**/*.{ts,tsx}',
    '!**/node_modules/**',
    '!**/*.d.ts',
    '!**/*.test.{ts,tsx}',
    // Entry files only wire libraries together. The Cypress tests run them for real.
    '!apps/*/src/{index.ts,bootstrap.tsx}',
  ],
  coverageThreshold: { global: { statements: 90, branches: 90, functions: 90, lines: 90 } },
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  roots: ['<rootDir>/apps', '<rootDir>/packages'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: { '^@portfolio/(.*)$': '<rootDir>/packages/$1' },
  // Some MSW dependencies ship only ES modules, so Babel has to transform them too.
  transform: { '^.+\\.(tsx?|jsx?|mjs)$': ['babel-jest', { rootMode: 'upward' }] },
  transformIgnorePatterns: [
    '/node_modules/(?!(rettime|until-async|@open-draft|@mswjs|msw|headers-polyfill|outvariant|strict-event-emitter)/)',
  ],
};
