/**
 * Configures Jest for unit and integration testing in this project. Specifies
 * test file locations, coverage collection, environment, and module resolution.
 * Jest is run in CI to ensure code quality and reliability.
 *
 * Test coverage requirements have to be adapted to the current state of the
 * codebase and will be increased over time.
 *
 * Uses `@swc/jest` to transform TypeScript and JavaScript files, which is
 * significantly faster than `ts-jest` since it strips types without type
 * checking. Type checking is handled separately by `lint:types` in CI.
 *
 * Uses `@jest/globals` for explicit imports of Jest globals rather than relying
 * on injected globals, which provides better TypeScript type safety tied
 * directly to the installed Jest version.
 *
 * **Test Process:**
 *
 * 1. Jest discovers test files in the `project/__tests__` directory.
 * 2. Jest discovers manual mocks in `__mocks__` directories adjacent to source
 *    files. Mocks have to use dynamic imports in a beforeAll hook to work
 *    correctly with ESM.
 * 3. Tests are executed in a Node.js environment.
 * 4. Code coverage is collected from `project/src`, excluding test files, type
 *    declarations, and generated type output folders.
 * 5. Coverage reports are generated in text-summary, lcov, and HTML formats.
 * 6. Module path aliases and ESM `.js` extension imports are resolved correctly
 *    via `moduleNameMapper` so tests can import TypeScript source files.
 * 7. CI checks will fail if coverage thresholds are not met.
 *
 * @file Jest configuration file.
 *
 * @author sphoon
 *
 * @see https://jestjs.io/docs/configuration
 */

/**
 * @type {import("jest").Config}
 *
 * @see https://jestjs.io/docs/configuration
 */
export default {
  // Test file discovery
  roots: [
    "<rootDir>/project/__tests__",
    "<rootDir>/project/src",
  ],
  testMatch: ["**/*.test.*", "**/*.spec.*"],

  // Mock lifecycle
  clearMocks: true,
  restoreMocks: true,

  // Coverage collection
  collectCoverageFrom: [
    "project/src/**/*.{js,mjs,cjs,ts,mts,cts}",
    "!project/src/**/*.test.*",
    "!project/src/**/*.spec.*",
    "!project/src/**/types/**",
    "!project/src/**/*.d.ts",
    "!project/src/**/*.tsbuildinfo",
    "!project/src/**/__mocks__/**",
  ],
  coverageDirectory: "<rootDir>/coverage",
  coverageReporters: ["text-summary", "lcov", "html"],
  // TODO: Adjust thresholds as code coverage improves.
  coverageThreshold: {
    global: {
      statements: 0,
      branches: 0,
      functions: 0,
      lines: 0,
    },
  },

  // Environment
  testEnvironment: "node",
  moduleFileExtensions: ["cjs", "cts", "js", "json", "mjs", "mts", "ts"],
  transform: {
    "^.+\\.[cm]?ts$": [
      "@swc/jest",
      {
        jsc: {
          parser: { syntax: "typescript" },
          target: "es2024",
        },
        module: { type: "commonjs" },
      },
    ],
    "^.+\\.[cm]?js$": [
      "@swc/jest",
      {
        jsc: {
          parser: { syntax: "ecmascript" },
          target: "es2024",
        },
        module: { type: "commonjs" },
      },
    ],
  },

  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};
