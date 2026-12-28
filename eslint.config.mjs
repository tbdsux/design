import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    "**/.next/**",
    "**/out/**",
    "**/build/**",
    "**/dist/**",
    "**/next-env.d.ts",
    // Copied as-is from the Bklit and EvilCharts registries; `shadcn add --overwrite` replaces them.
    "packages/ui/components/charts/**",
    "packages/ui/components/evilcharts/**",
    "packages/ui/components/shimmering-text.tsx",
  ]),
]);

export default eslintConfig;
