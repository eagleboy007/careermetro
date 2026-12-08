import { defineConfig } from "vitest/config";
import base from "./vitest.config";

// Evals call the real Claude API and cost money, so they run only through `npm run eval:parse`, `npm run eval:jd`, `npm run eval:explain`, `npm run eval:build` and `npm run eval:mock`,
// never with `npm test`.
export default defineConfig({
  resolve: base.resolve,
  // The parse eval set has grown to about 370 resumes; at 8 calls at a time it takes about 10 minutes.
  test: { include: ["src/evals/**/*.eval.ts"], testTimeout: 45 * 60_000 },
});
