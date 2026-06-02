import js from "@eslint/js";
import json from "@eslint/json";
import prettierConfig from "eslint-config-prettier";
import jsdoc from "eslint-plugin-jsdoc";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

import importX from "eslint-plugin-import-x";
import jest from "eslint-plugin-jest";
import licenseHeader from "eslint-plugin-license-header";
import node from "eslint-plugin-n";
import security from "eslint-plugin-security";

/**
 * ESLint is used to enforce code quality and consistency across the project.
 * The configuration is split into sections for shared JS/TS rules, JS-only
 * rules, TS-only rules, JSON, and test files. Type-aware linting is enabled for
 * TypeScript files via the project service.
 *
 * **Plugins:**
 *
 * - `@eslint/js` core ESLint recommended rules.
 * - `@eslint/json` linting for JSON, JSONC, and JSON5 files.
 * - `typescript-eslint` TypeScript-aware rules and type-checked linting.
 * - `eslint-plugin-n` Node.js-specific rules and best practices.
 * - `eslint-plugin-import-x` import/export correctness and cycle detection.
 * - `eslint-plugin-security` detects common security vulnerabilities.
 * - `eslint-plugin-jsdoc` enforces JSDoc comment correctness.
 * - `eslint-plugin-license-header` enforces license headers on source files.
 * - `eslint-config-prettier` disables formatting rules.
 *
 * @file ESLint configuration file.
 *
 * @author sphoon
 *
 * @see https://eslint.org/docs/latest/use/configure/configuration-files
 */

/**
 * @type {import("eslint").Linter.Config[]}
 *
 * @see https://eslint.org/docs/latest/use/configure/configuration-files
 */
export default defineConfig([
  // Global ignores
  globalIgnores([
    "package-lock.json",
    "dist/**",
    "coverage/**",
    "docs/**",
    "**/*.d.ts",
    "**/types/**",
    "**/*.tsbuildinfo",
  ]),

  // Shared JS/TS
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: {
      js,
      jsdoc,
      "import-x": importX,
      security,
      "license-header": licenseHeader,
    },
    extends: [
      "js/recommended",
      security.configs.recommended,
    ],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      "import-x/no-cycle": ["error", { ignoreExternal: true }],
      "import-x/no-duplicates": "error",
      "import-x/no-self-import": "error",
      "import-x/no-useless-path-segments": "warn",
      "security/detect-object-injection": "warn",
      "security/detect-non-literal-fs-filename": "warn",
      "jsdoc/check-param-names": "error",
      "jsdoc/require-param": "error",
      "jsdoc/require-returns": "error",
      "license-header/header": ["error", ".licenseheader"],
    },
    settings: {
      "import-x/resolver": {
        typescript: { alwaysTryTypes: true },
        node: { extensions: [".js", ".ts", ".json"] },
      },
      jsdoc: {
        mode: "typescript",
      },
      node: {
        tryExtensions: [".js", ".ts", ".mjs", ".mts", ".cjs", ".cts", ".json"],
      },
    },
  },

  // JavaScript
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [tseslint.configs.disableTypeChecked],
  },

  // TypeScript
  {
    files: ["**/*.{ts,mts,cts}"],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
    },
  },

  // Node.js
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { n: node },
    extends: ["n/recommended-module"],
    rules: {
      "n/prefer-node-protocol": "error",
      "n/prefer-global/process": "error",
    },
  },

  // JSON
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },

  // JSONC
  {
    files: ["**/*.jsonc"],
    plugins: { json },
    language: "json/jsonc",
    extends: ["json/recommended"],
  },

  // JSON5
  {
    files: ["**/*.json5"],
    plugins: { json },
    language: "json/json5",
    extends: ["json/recommended"],
  },

  // Jest
  {
    files: [
      "project/__tests__/**/*.test.*",
      "project/__tests__/**/*.spec.*",
      "project/__mocks__/**/*",
    ],
    extends: [jest.configs["flat/recommended"]],
    rules: {
      "jest/consistent-test-it": ["error"],
      "jest/no-conditional-in-test": "error",
      "jest/no-confusing-set-timeout": "error",
      "jest/no-duplicate-hooks": "error",
      "jest/no-test-return-statement": "error",
      "jest/no-unneeded-async-expect-function": "error",
      "jest/padding-around-all": "warn",
      "jest/prefer-called-with": "error",
      "jest/prefer-comparison-matcher": "warn",
      "jest/prefer-each": "warn",
      "jest/prefer-equality-matcher": "warn",
      "jest/prefer-expect-resolves": "warn",
      "jest/prefer-hooks-in-order": "warn",
      "jest/prefer-hooks-on-top": "error",
      "jest/prefer-importing-jest-globals": "warn",
      "jest/prefer-jest-mocked": "warn",
      "jest/prefer-lowercase-title": "warn",
      "jest/prefer-mock-promise-shorthand": "warn",
      "jest/prefer-mock-return-shorthand": "warn",
      "jest/prefer-spy-on": "warn",
      "jest/prefer-strict-equal": "warn",
      "jest/prefer-to-be": "warn",
      "jest/prefer-to-contain": "warn",
      "jest/prefer-to-have-been-called": "warn",
      "jest/prefer-to-have-been-called-times": "warn",
      "jest/prefer-to-have-length": "warn",
      "jest/prefer-todo": "warn",
      "jest/require-top-level-describe": "error",

      "jsdoc/require-param": "off",
      "jsdoc/require-returns": "off",
      "jsdoc/check-param-names": "off",
      "jsdoc/require-jsdoc": "off",
      "license-header/header": "off",
      "n/no-unpublished-import": "off",
      "n/no-missing-import": "off",
    },
  },

  // Benchmarks
  {
    files: ["project/bench/**/*"],
    rules: {
      "no-console": "off",
      "license-header/header": "off",
      "jsdoc/require-param": "off",
      "jsdoc/require-returns": "off",
      "jsdoc/require-jsdoc": "off",
      "n/no-unpublished-import": "off",
      "n/no-missing-import": "off",
    },
  },

  // Config files
  {
    files: ["**/*.config.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      "license-header/header": "off",
      "n/no-process-exit": "off",
    },
  },

  prettierConfig,
]);
