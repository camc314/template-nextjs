import { defineConfig } from "oxlint"

export default defineConfig({
  // https://oxc.rs/docs/guide/usage/linter/plugins.html
  plugins: [
    "eslint",
    // "react",
    "typescript",
    "nextjs",
    "node",
    "vitest",
    "jsdoc",
    "import",
    // "unicorn"
  ],
  categories: {
    correctness: "error",
    suspicious: "warn",
    perf: "warn",
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },
  env: {
    node: true,
    builtin: true,
  },
  ignorePatterns: [
    "**/.next/**",
    "private_notes/**",
    "**/.config/**",
    "apps/website/postcss.config.js",
    "apps/website/next.config.ts",
    "packages/search/training/**",
    "apps/website/src/services/client/**",
  ],
  rules: {
    "@typescript-eslint/restrict-plus-operands": [
      "error",
      {
        allowAny: false,
        allowBoolean: false,
        allowNullish: false,
        allowNumberAndString: false,
        allowRegExp: false,
      },
    ],
    "@typescript-eslint/restrict-template-expressions": [
      "error",
      {
        allowNumber: true,
        allowBoolean: true,
      },
    ],
    "@typescript-eslint/return-await": ["error", "error-handling-correctness-only"],
    "no-unsafe-type-assertion": "off",
    "no-shadow": "off",
    "no-unused-vars": "off",
    "no-unused-expressions": "off",
    "no-await-in-loop": "off",
    "no-named-as-default-member": "off",
    "no-img-element": "allow",
    "no-named-as-default": "off",
    "no-unassigned-import": ["error", { allow: ["**/*.css"] }],
    "react/react-in-jsx-scope": "off",
  },
  overrides: [
    {
      files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
      rules: {
        "constructor-super": "off",
        "no-class-assign": "off",
        "no-const-assign": "off",
        "no-dupe-class-members": "off",
        "no-dupe-keys": "off",
        "no-func-assign": "off",
        "no-import-assign": "off",
        "no-new-native-nonconstructor": "off",
        "no-obj-calls": "off",
        "no-redeclare": "off",
        "no-setter-return": "off",
        "no-this-before-super": "off",
        "no-unsafe-negation": "off",
        "no-var": "error",
        "no-with": "off",
        "prefer-const": "error",
        "prefer-rest-params": "error",
        "prefer-spread": "error",
      },
    },
  ],
})
