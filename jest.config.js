module.exports = {
  testEnvironment: 'node',
  testMatch: ["**/tests/**/*.test.js"],
  collectCoverage: true,
  coverageDirectory: "reports/coverage",
  coverageReporters: ["text", "html", "lcov"],
  verbose: true,
  testTimeout: 15000
};