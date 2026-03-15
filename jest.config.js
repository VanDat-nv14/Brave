/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.js', '**/*.test.js'],
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['apps/**/*.js', 'app.js'],
  coveragePathIgnorePatterns: ['/node_modules/', '/apps/views/'],
  testPathIgnorePatterns: ['/node_modules/'],
};
