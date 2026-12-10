import { defineConfig } from "vitest/config";

// Node 25+ has a global localStorage of its own, unusable without
// --localstorage-file, that hides jsdom's: tests touching localStorage
// failed. Turned off where this Node has it, so jsdom's is the one tests see.
const NO_NODE_WEBSTORAGE = "--no-experimental-webstorage";
const execArgv = process.allowedNodeEnvironmentFlags.has(NO_NODE_WEBSTORAGE) ? [NO_NODE_WEBSTORAGE] : [];

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    execArgv,
  },
});
