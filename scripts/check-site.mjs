// Checks the built site before it can be deployed.
// Usage: node scripts/check-site.mjs out
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "out";
const problems = [];
const must = ["AWS Certified", "Solutions Architect", 'id="contact"', 'id="projects"'];

for (const name of ["index.html", "404.html"]) {
  if (!existsSync(join(dir, name))) problems.push(`${name} is missing`);
}

const pages = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".html")) : [];
for (const page of pages) {
  const html = readFileSync(join(dir, page), "utf8");
  if (page === "index.html") {
    for (const text of must) if (!html.includes(text)) problems.push(`index.html does not contain: ${text}`);
  }
  // Every local file the page points to must exist.
  for (const [, url] of html.matchAll(/(?:src|href)="(?!https?:|\/\/|mailto:|data:|#|\/")([^"]+)"/g)) {
    const file = join(dir, decodeURIComponent(url.split(/[?#]/)[0]));
    if (!existsSync(file) || !statSync(file).isFile()) problems.push(`${page} points to a missing file: ${url}`);
  }
}

// Pictures are also named inside the page's code, so check those names too.
const chunks = join(dir, "_next/static/chunks");
for (const name of existsSync(chunks) ? readdirSync(chunks).filter((f) => f.endsWith(".js")) : []) {
  for (const [, picture] of readFileSync(join(chunks, name), "utf8").matchAll(/["'`/]([\w-]+\.webp)["'`]/g)) {
    if (!existsSync(join(dir, picture))) problems.push(`the page's code points to a missing picture: ${picture}`);
  }
}

if (problems.length) {
  console.error("The site is not ready:\n- " + [...new Set(problems)].join("\n- "));
  process.exit(1);
}
console.log(`Site looks complete (${pages.length} pages checked).`);
