import { globSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import { basename, resolve } from "node:path";
import { libInjectCss } from "vite-plugin-lib-inject-css";
import dts from "unplugin-dts/vite";
import { filterKnownWarnings } from "./vite-plugin-filter-warnings.ts";

const browserEntries = {
  // Standalone CSS entries keep both public stylesheets opt-in.
  index: resolve(import.meta.dirname, "src/assets/css/base.css"),
  wdt: resolve(import.meta.dirname, "src/assets/css/themes/wdt/_base.css"),
  ...Object.fromEntries(
    globSync("src/components/**/*.vue", { cwd: import.meta.dirname }).map((file) => [
      basename(file, ".vue"),
      resolve(import.meta.dirname, file),
    ]),
  ),
};

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    filterKnownWarnings,
    !isSsrBuild && libInjectCss(),
    !isSsrBuild &&
      dts({
        processor: "vue",
        tsconfigPath: "./tsconfig.app.json",
      }),
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === "selectedcontent",
        },
      },
    }),
    vueDevTools(),
  ],
  // Iconify is bundled in both entries and is only a development dependency.
  ssr: { noExternal: ["@iconify/vue"] },
  build: {
    outDir: isSsrBuild ? "dist/ssr" : "dist",
    copyPublicDir: !isSsrBuild,
    target: "esnext",
    lib: {
      entry: {
        library: resolve(import.meta.dirname, "src/index.ts"),
        ...(!isSsrBuild && browserEntries),
      },
      formats: ["es"],
      fileName: (_, name) => `${name}.js`,
    },
    cssCodeSplit: true,
    rolldownOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ["@vee-validate/zod", "vee-validate", "vue", "vue-router", "zod"],
    },
  },

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
