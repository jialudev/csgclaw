import { existsSync, readdirSync, readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const packageManifest = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as {
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
};

const businessEntries = Object.fromEntries(
  readdirSync(new URL("./src/business/", import.meta.url), { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() && existsSync(new URL("./src/business/" + entry.name + "/index.ts", import.meta.url)),
    )
    .map(({ name }) => [name, "src/business/" + name + "/index.ts"]),
);

const externals = [...Object.keys(packageManifest.dependencies), ...Object.keys(packageManifest.peerDependencies)];

export default defineConfig(({ mode }) => {
  const business = mode === "business";
  return {
    base: "./",
    plugins: business ? [tailwindcss(), react()] : [react()],
    define: { "import.meta.env.CSGCLAW_UI_LEGACY_CLASSES": "false" },
    build: {
      outDir: business ? "dist/business" : "dist",
      lib: {
        entry: business
          ? { ...businessEntries, all: "src/business/all.ts", styles: "src/buildBusinessStyles.ts" }
          : "src/build.ts",
        formats: ["es"],
        fileName: (_, name) => (business ? name + ".js" : "index.js"),
        cssFileName: business ? "business" : "styles",
      },
      rolldownOptions: {
        external: (id) =>
          id === "csgclaw-ui" ||
          (!id.endsWith(".css") &&
            externals.some((dependency) => id === dependency || id.startsWith(dependency + "/"))),
        output: { comments: { legal: true } },
      },
    },
  };
});
