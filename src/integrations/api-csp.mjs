import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Adds the PUBLIC_API_URL origin (e.g. https://geekhoppers-backend.onrender.com) to the
 * CSP connect-src in dist/_headers, so the careers form can reach whichever host the
 * backend is deployed on without hand-editing headers.
 */
export default function apiCsp() {
  return {
    name: "geekhoppers-api-csp",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const apiUrl = process.env.PUBLIC_API_URL;
        const file = fileURLToPath(new URL("_headers", dir));
        if (!apiUrl || !existsSync(file)) return;
        const origin = new URL(apiUrl).origin;
        const headers = readFileSync(file, "utf8");
        if (headers.includes(origin)) return;
        writeFileSync(file, headers.replace("connect-src 'self'", `connect-src 'self' ${origin}`));
        logger.info(`allowed ${origin} in connect-src`);
      },
    },
  };
}
