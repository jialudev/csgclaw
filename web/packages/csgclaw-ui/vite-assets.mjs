import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const contentTypes = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".mjs": "text/javascript",
  ".js": "text/javascript",
  ".wasm": "application/wasm",
};

export function csgclawBusinessAssets() {
  const require = createRequire(import.meta.url);
  const root = path.dirname(require.resolve("pdfjs-dist/package.json"));
  const assets = new Map();
  for (const directory of ["cmaps", "standard_fonts", "wasm"]) {
    for (const name of readdirSync(path.join(root, directory))) {
      assets.set(`pdfjs/${directory}/${name}`, readFileSync(path.join(root, directory, name)));
    }
  }
  assets.set("pdfjs/pdf.worker.min.mjs", readFileSync(path.join(root, "build", "pdf.worker.min.mjs")));
  const assetRoot = fileURLToPath(new URL("./assets/", import.meta.url));
  assets.set("sse-shared-worker.js", readFileSync(path.join(assetRoot, "sse-shared-worker.js")));
  for (const directory of ["avatar", "icons", "model-providers"]) {
    for (const entry of readdirSync(path.join(assetRoot, directory), { withFileTypes: true })) {
      if (entry.isFile() && contentTypes[path.extname(entry.name)]) {
        const name = directory + "/" + entry.name;
        assets.set(name, readFileSync(path.join(assetRoot, name)));
      }
    }
  }
  return {
    name: "csgclaw-business-assets",
    generateBundle() {
      for (const [name, source] of assets) {
        this.emitFile({ type: "asset", fileName: name, source });
      }
    },
    configureServer(server) {
      const prefix = server.config.base;
      server.middlewares.use((request, response, next) => {
        const pathname = request.url?.split("?")[0] || "";
        const source = pathname.startsWith(prefix) ? assets.get(pathname.slice(prefix.length)) : undefined;
        if (!source) return next();
        response.setHeader("Content-Type", contentTypes[path.extname(pathname)] ?? "application/octet-stream");
        response.end(source);
      });
    },
  };
}
