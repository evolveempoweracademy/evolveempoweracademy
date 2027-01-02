import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Preserve the established CRM implementation while porting its UI to Next 16.
  // Its original codebase permits dynamic Prisma/filter payloads and effect-driven fetches.
  {
    files: ["src/app/crm/**/*.{ts,tsx}", "src/app/api/crm/**/*.ts", "src/app/api/task-attachments/**/*.ts", "src/components/crm/**/*.{ts,tsx}", "src/components/shared/**/*.{ts,tsx}", "src/lib/crm/**/*.ts", "src/lib/attachments.ts", "src/lib/prisma.ts", "src/lib/whatsapp.ts", "tests/crm/**/*.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "off", "react-hooks/set-state-in-effect": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
