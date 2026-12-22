import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import { resolve } from "path";
import dts from "unplugin-dts/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    dts({
      processor: "vue",
      // NodeNext needs explicit extensions to resolve the generated .vue.d.ts files.
      beforeWriteFile(filePath, content) {
        if (filePath.endsWith("/index.d.ts")) {
          return { content: content.replace(/\.vue(?=['"])/g, ".vue.js") };
        }
      },
      tsconfigPath: "./tsconfig.app.json",
    }),
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => ["selectedcontent"].includes(tag),
        },
      },
    }),
    vueDevTools(),
  ],
  build: {
    target: "esnext",
    lib: {
      entry: [
        resolve(import.meta.dirname, "src/index.ts"),
        resolve(import.meta.dirname, "src/wdt.ts"),
      ],
      formats: ["es", "cjs"],
      fileName: (format, entryName) => {
        const name = entryName === "index" ? "library" : entryName;
        return format === "es" ? name + ".js" : name + ".cjs";
      },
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
});
