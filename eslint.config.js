'use strict';

/**
 * ESLint 9 flat configuration for first-party GateOne dashboard code.
 * This baseline enables deterministic security/correctness checks without
 * assuming browser globals are Node globals or silently linting vendored code.
 */
module.exports = [
  {
    ignores: [
      "external/**",
      "vendor/**",
      "node_modules/**",
      "dist/**",
      "build/**"
    ]
  },
  {
    files: ["src/dashboard/**/*.js", "tests/dashboard/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module"
    },
    rules: {
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-debugger": "error",
      "no-unreachable": "error",
      "no-unsafe-finally": "error",
      "no-constant-condition": ["error", { "checkLoops": false }],
      "no-dupe-keys": "error",
      "no-duplicate-case": "error",
      "no-func-assign": "error",
      "no-global-assign": "error",
      "no-invalid-regexp": "error",
      "no-irregular-whitespace": "error",
      "no-sparse-arrays": "error",
      "valid-typeof": "error"
    }
  }
];
