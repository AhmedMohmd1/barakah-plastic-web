import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync } from "fs";
import type { Plugin } from "vite";
import { componentTagger } from "lovable-tagger";

type Json = { [key: string]: Json } | Json[] | string;

/** `en` with every key it is missing (or has left blank) taken from `ar`. */
const fillFrom = (ar: Json, en: Json | undefined, path: string, missing: string[]): Json => {
  if (typeof ar === "string") {
    if (typeof en === "string" && en.trim()) return en;
    missing.push(path);
    return ar;
  }
  const child = (key: string) => (en as Record<string, Json> | undefined)?.[key];
  const filled = Object.entries(ar)
    // Arabic has plural forms English doesn't; only _other exists in both.
    .filter(([key]) => !/_(zero|one|two|few|many)$/.test(key))
    .map(([key, value]) => [key, fillFrom(value, child(key), path ? `${path}.${key}` : key, missing)] as const);
  if (Array.isArray(ar)) return filled.map(([, value]) => value);
  return { ...(en as Record<string, Json>), ...Object.fromEntries(filled) };
};

/**
 * Missing English interface text falls back to Arabic, at build time: a page loads only its own
 * language, so the browser has no Arabic to fall back to. The build log names what is missing.
 */
const englishFallback = (): Plugin => ({
  name: "english-fallback",
  enforce: "pre",
  load(id) {
    if (!id.endsWith("/src/i18n/locales/en.json")) return;
    const arPath = id.replace(/en\.json$/, "ar.json");
    this.addWatchFile(arPath);
    const missing: string[] = [];
    const read = (file: string) => JSON.parse(readFileSync(file, "utf8")) as Json;
    const filled = fillFrom(read(arPath), read(id), "", missing);
    if (missing.length) this.warn(`Not translated, shown in Arabic: ${missing.join(", ")}`);
    return JSON.stringify(filled);
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  // The year is fixed at build time so the prerendered HTML and the client render agree
  // (reading the clock during render breaks hydration when the year changes).
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  server: {
    host: "::",
    port: 8080,
    allowedHosts: ['777fc696-82bd-4d40-97fc-0dba950ba5bf.lovableproject.com']
  },
  plugins: [
    englishFallback(),
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime"],
  },
  build: {
    target: 'es2015',
    // scripts/prerender.ts reads it to preload each page's language file, then deletes it.
    manifest: !isSsrBuild,
    minify: 'terser',
    rollupOptions: {
      // The SSR build (for scripts/prerender.ts) keeps dependencies external, so chunking
      // only applies to the client build.
      output: isSsrBuild ? {} : {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          // No manual 'ui' chunk: Radix Dialog/Select are only used by the lazy quote modal,
          // and grouping them here dragged them (plus shared Radix deps) into the initial load.
          icons: ['lucide-react'],
          utils: ['clsx', 'class-variance-authority', 'tailwind-merge'],
        },
      },
    },
    terserOptions: {
      compress: {
        drop_console: mode === 'production',
        drop_debugger: mode === 'production',
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
    force: true,
  },
}));

