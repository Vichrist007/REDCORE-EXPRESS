import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline, Readable } from "node:stream";
import app from "./dist/server/server.js";

const clientDirectory = resolve(fileURLToPath(new URL("./dist/client/", import.meta.url)));
const hopByHopHeaders = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
]);
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

async function serveStaticFile(pathname, method, outgoing) {
  if (method !== "GET" && method !== "HEAD") return false;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return false;
  }

  const filePath = resolve(clientDirectory, `.${decodedPath}`);
  if (!filePath.startsWith(`${clientDirectory}${sep}`)) return false;

  let file;
  try {
    file = await stat(filePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return false;
    throw error;
  }
  if (!file.isFile()) return false;

  outgoing.statusCode = 200;
  outgoing.setHeader(
    "content-type",
    contentTypes.get(extname(filePath).toLowerCase()) ?? "application/octet-stream",
  );
  outgoing.setHeader("content-length", file.size);
  if (pathname.startsWith("/assets/")) {
    outgoing.setHeader("cache-control", "public, max-age=31536000, immutable");
  }

  if (method === "HEAD") {
    outgoing.end();
    return true;
  }

  await new Promise((resolvePipeline, rejectPipeline) => {
    pipeline(createReadStream(filePath), outgoing, (error) => {
      if (error) rejectPipeline(error);
      else resolvePipeline();
    });
  });
  return true;
}

const server = createServer(async (incoming, outgoing) => {
  try {
    const host = incoming.headers.host ?? "localhost";
    const forwardedProtoHeader = incoming.headers["x-forwarded-proto"];
    const forwardedProto = Array.isArray(forwardedProtoHeader)
      ? forwardedProtoHeader[0]
      : forwardedProtoHeader;
    const protocol =
      incoming.socket.encrypted || forwardedProto?.split(",")[0]?.trim().toLowerCase() === "https"
        ? "https"
        : "http";
    const url = new URL(incoming.url ?? "/", `${protocol}://${host}`);
    const method = incoming.method ?? "GET";
    if (await serveStaticFile(url.pathname, method, outgoing)) return;

    const headers = new Headers();

    for (const [name, value] of Object.entries(incoming.headers)) {
      if (value === undefined || hopByHopHeaders.has(name)) continue;
      for (const item of Array.isArray(value) ? value : [value]) {
        headers.append(name, item);
      }
    }

    const hasBody = method !== "GET" && method !== "HEAD";
    const request = new Request(url, {
      method,
      headers,
      ...(hasBody ? { body: Readable.toWeb(incoming), duplex: "half" } : {}),
    });
    const response = await app.fetch(request, process.env, undefined);

    outgoing.statusCode = response.status;
    for (const [name, value] of response.headers) {
      if (name !== "set-cookie") outgoing.setHeader(name, value);
    }
    const cookies = response.headers.getSetCookie();
    if (cookies.length > 0) outgoing.setHeader("set-cookie", cookies);

    if (!response.body || method === "HEAD") {
      outgoing.end();
      return;
    }

    Readable.fromWeb(response.body).pipe(outgoing);
  } catch (error) {
    console.error("Request failed:", error);
    if (outgoing.headersSent) outgoing.destroy(error);
    else {
      outgoing.statusCode = 500;
      outgoing.setHeader("content-type", "text/plain; charset=utf-8");
      outgoing.end("Internal Server Error");
    }
  }
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, "0.0.0.0", () => {
  console.log(`REDCORE EXPRESS listening on port ${port}`);
});

server.on("error", (error) => {
  console.error("Unable to start REDCORE EXPRESS:", error);
  process.exitCode = 1;
});
