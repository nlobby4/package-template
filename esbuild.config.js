/**
 * Configures esbuild for bundling this project. Handles both watch mode for
 * development and one-shot production builds.
 *
 * This configuration produces a dual ESM/CJS build by default, which is
 * recommended for npm packages so consumers on any module system can import the
 * package.
 *
 * **Build Process:**
 *
 * 1. Esbuild reads the entrypoint and resolves all local imports.
 * 2. External packages (node_modules) are left unbundled.
 * 3. TypeScript is stripped without type checking (run lint:types for that).
 * 4. Source maps are emitted alongside the output for debugger support.
 * 5. In watch mode, the plugin emits structured log lines for VS Code problem
 *    matching. In production mode, both ESM and CJS builds are produced.
 *
 * @file Esbuild configuration file.
 *
 * @author sphoon
 *
 * @see https://esbuild.github.io/api/
 */

import * as esbuild from "esbuild";

const watch = process.argv.includes("--watch");

/**
 * Shared build options for all output formats.
 *
 * @type {import("esbuild").BuildOptions}
 */
const options = {
  entryPoints: ["project/src/index.ts"],
  outdir: "dist",
  platform: "node",
  bundle: true,
  packages: "external",
  sourcemap: true,
  minify: false,
  logLevel: "silent",
  drop: ["console", "debugger"],
  legalComments: "linked",
};

/**
 * Plugin that emits structured log lines compatible with the VS Code
 * watch:esbuild problem matcher defined in .vscode/tasks.json.
 *
 * Errors are deduplicated before logging since esbuild may report the same
 * error multiple times through different internal passes.
 *
 * @type {import("esbuild").Plugin}
 */
const watchPlugin = {
  name: "watch-plugin",
  setup(build) {
    build.onStart(() => {
      console.log("[watch] build started");
    });

    build.onEnd(async (result) => {
      const seen = new Set();

      const errors = result.errors.filter((error) => {
        const key = `${error.text}:${error.location?.file}:${error.location?.line}`;

        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      if (errors.length > 0) {
        const formatted = await esbuild.formatMessages(errors, {
          kind: "error",
          color: true,
        });

        formatted.forEach((msg) => process.stderr.write(msg));
      }

      console.log("[watch] build finished");
    });
  },
};

if (watch) {
  const ctx = await esbuild.context({
    ...options,
    format: "esm",
    outExtension: { ".js": ".mjs" },
    plugins: [watchPlugin],
  });

  await ctx.watch();
} else {
  await Promise.all([
    esbuild.build({
      ...options,
      format: "esm",
      outExtension: { ".js": ".mjs" },
    }),
    esbuild.build({
      ...options,
      format: "cjs",
      outExtension: { ".js": ".cjs" },
    }),
  ]);
}
