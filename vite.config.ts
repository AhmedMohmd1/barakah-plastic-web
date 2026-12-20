import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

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

