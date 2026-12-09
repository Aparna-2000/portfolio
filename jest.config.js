module.exports = {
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
