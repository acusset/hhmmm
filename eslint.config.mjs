import nextConfig from "eslint-config-next";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = [
  ...nextConfig,
  {
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      // Empty groups => sort every import together, alphabetically by
      // specifier, matching the editor "Organize Imports" command.
      "simple-import-sort/imports": ["error", { groups: [] }],
      "simple-import-sort/exports": "error",
    },
  },
  {
    ignores: [".next/**", "node_modules/**"],
  },
];

export default eslintConfig;
