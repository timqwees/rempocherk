// Standalone Node server for the TanStack Start SSR build.
// Usage after `npm run build`: node scripts/node-server.mjs
// Env: PORT (default 3000), HOST (default 0.0.0.0), PHP_ENDPOINT (default http://127.0.0.1:8080)
//
// /send/email and the SEO endpoints are proxied to the PHP QweesCore backend.
// All other requests are handled by the SSR bundle (React pages, client assets).
import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import handler from "../dist/server/server.js";

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";
const phpEndpoint = (process.env.PHP_ENDPOINT || "http://127.0.0.1:8080").replace(/\/+$/, "");
const trustProxy = process.env.TRUST_PROXY_IP === "1";
const phpPaths = new Set([
  "/send/email",
  "/robots.txt",
  "/sitemap.xml",
  "/sitemap-pages.xml",
  "/sitemap-services.xml",
  "/sitemap-blog.xml",
  "/llms.txt",
  "/llms-full.txt",
]);
const clientDir = fileURLToPath(new URL("../dist/client/", import.meta.url));
const MIME = {
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

function forwardHeaders(headers) {
  const out = new Headers();
  for (const [key, value] of Object.entries(headers)) {
    if (value === undefined) continue;
    if (["connection", "keep-alive", "transfer-encoding", "upgrade", "proxy-authorization"].includes(key.toLowerCase())) continue;
    out.set(key, Array.isArray(value) ? value.join(", ") : value);
  }
  return out;
}

async function serveStatic(req, res, url) {
  if (!(url.pathname.startsWith("/assets/") || /\.[a-zA-Z0-9]+$/.test(url.pathname))) return false;
  const relative = normalize(url.pathname).replace(/^\/+/, "");
  const file = join(clientDir, relative);
  if (!file.startsWith(clientDir)) return false;
  try {
    const info = await stat(file);
    if (!info.isFile()) return false;
    const type = MIME[extname(file).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": info.size,
      "Cache-Control": "public, max-age=3600",
    });
    createReadStream(file).pipe(res);
    return true;
  } catch {
    return false;
  }
}

// Resolve the real client IP for PHP's rate limit. When Node itself is the edge,
// use the socket address. When it sits behind a trusted proxy/Cloudflare, honor
// CF-Connecting-IP or the rightmost X-Forwarded-For entry (the one the proxy added).
// Never forward a client-supplied X-Forwarded-For unchanged.
function resolveClientIp(req) {
  if (trustProxy) {
    const cf = req.headers["cf-connecting-ip"];
    if (cf) return String(cf).trim();
    const xff = req.headers["x-forwarded-for"];
    if (xff) {
      const chain = String(xff).split(",").map((part) => part.trim()).filter(Boolean);
      if (chain.length) return chain[chain.length - 1];
    }
  }
  return req.socket.remoteAddress || "unknown";
}

function proxyToPhp(req, res, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(phpEndpoint + req.url);
    const headers = { ...req.headers };
    delete headers["transfer-encoding"];
    delete headers["connection"];
    // Preserve the original host so PHP generates rempocherk.ru URLs, not 127.0.0.1.
    headers.host = req.headers.host || `${url.hostname}:${url.port}`;
    // Replace any client-supplied forwarding headers with the resolved client IP.
    const clientIp = resolveClientIp(req);
    headers["x-forwarded-for"] = clientIp;
    headers["x-real-ip"] = clientIp;
    if (body) headers["content-length"] = String(body.length);
    else delete headers["content-length"];

    const proxyReq = http.request({
      hostname: url.hostname,
      port: url.port || 80,
      path: req.url,
      method: req.method,
      headers,
    }, (proxyRes) => {
      const chunks = [];
      proxyRes.on("data", (chunk) => chunks.push(chunk));
      proxyRes.on("end", () => {
        const buf = Buffer.concat(chunks);
        const resHeaders = {};
        for (const [key, value] of Object.entries(proxyRes.headers)) {
          if (["content-encoding", "transfer-encoding", "connection", "content-length"].includes(key.toLowerCase())) continue;
          resHeaders[key] = Array.isArray(value) ? value.join(", ") : value;
        }
        if (buf.length) resHeaders["content-length"] = String(buf.length);
        res.writeHead(proxyRes.statusCode || 502, resHeaders);
        res.end(buf);
      });
    });
    proxyReq.on("error", reject);
    if (body) proxyReq.write(body);
    proxyReq.end();
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const body = await readBody(req);

    // PHP backend for lead submissions and machine-readable SEO endpoints.
    if (phpPaths.has(url.pathname)) {
      await proxyToPhp(req, res, body);
      return;
    }

    // Client assets from dist/client (hashed JS/CSS, images, fonts).
    if (await serveStatic(req, res, url)) return;

    // React SSR.
    const request = new Request(`http://${req.headers.host || "localhost"}${req.url}`, {
      method: req.method,
      headers: forwardHeaders(req.headers),
      body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
      duplex: "half",
    });
    const response = await handler.fetch(request);
    const resHeaders = {};
    response.headers.forEach((value, key) => {
      if (["content-encoding", "transfer-encoding", "connection"].includes(key.toLowerCase())) return;
      resHeaders[key] = value;
    });
    res.writeHead(response.status, resHeaders);
    if (response.body) {
      for await (const chunk of response.body) res.write(chunk);
      res.end();
    } else {
      res.end();
    }
  } catch (error) {
    process.stderr.write(`[node-server] ${error?.stack || error}\n`);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
    } else {
      res.destroy();
    }
  }
});

server.listen(port, host, () => {
  process.stdout.write(`[node-server] http://${host}:${port} (PHP: ${phpEndpoint})\n`);
});