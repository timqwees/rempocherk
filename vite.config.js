import { readFileSync } from "node:fs";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Self-hosted build: no Base44/Cloudflare plugins. The app is a TanStack Start
// SSR app that runs on a normal Node server; forms go to the PHP backend.
const NOT_PREBUNDLED = new Set([
  "react",
  "react-dom",
  "@tanstack/react-start",
  "@tanstack/react-router",
  "@tanstack/react-router-ssr-query",
  "tailwindcss-animate",
]);
const { dependencies } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const SDK_TRANSPORTS = ["partysocket", "socket.io-client"];
const PREBUNDLE = [...Object.keys(dependencies).filter((name) => !NOT_PREBUNDLED.has(name)), ...SDK_TRANSPORTS];
const phpTarget = (process.env.PHP_PROXY_TARGET || "http://127.0.0.1:8080").replace(/\/+$/, "");
const phpProxy = {
  target: phpTarget,
  changeOrigin: false,
  headers: { host: process.env.SITE_HOST || "rempocherk.ru" },
};
const BROWSER_PREBUNDLE = [
  "@tanstack/react-router",
  "@tanstack/react-router/ssr/client",
  "@tanstack/router-core",
  "@tanstack/router-core/isServer",
  "@tanstack/router-core/ssr/client",
  "@tanstack/history",
  "@tanstack/start-fn-stubs",
  "seroval",
  "seroval-plugins/web",
  "cookie-es",
];

export default defineConfig({
  optimizeDeps: { include: [...PREBUNDLE, ...BROWSER_PREBUNDLE] },
  environments: {
    ssr: {
      optimizeDeps: { include: PREBUNDLE },
      build: {
        sourcemap: true,
        rolldownOptions: { output: { sourcemapExcludeSources: true } },
      },
    },
  },
  // Dev-only proxy: the production Node server does the same for /send/email
  // and the SEO endpoints, so `npm run dev` can reach a local PHP backend.
  server: {
    proxy: {
      "/send/email": phpProxy,
      "/robots.txt": phpProxy,
      "/sitemap.xml": phpProxy,
      "/sitemap-pages.xml": phpProxy,
      "/sitemap-services.xml": phpProxy,
      "/sitemap-blog.xml": phpProxy,
      "/llms.txt": phpProxy,
      "/llms-full.txt": phpProxy,
    },
  },
  plugins: [tanstackStart({ srcDirectory: "src" }), react()],
});
