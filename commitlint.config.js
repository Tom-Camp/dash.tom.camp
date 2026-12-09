// Same types the conventional-pre-commit hook allows in .pre-commit-config.yaml,
// so the local commit-msg hook and the CI check agree.
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "docs", "style", "refactor", "test", "chore", "ci", "build"],
    ],
  },
};
