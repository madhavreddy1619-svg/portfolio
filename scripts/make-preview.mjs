#!/usr/bin/env node
/**
 * Builds a self-contained static copy of the site in ./preview that works from any folder
 * (used for the private Claude artifact preview). Not needed for Vercel.
 *   node scripts/make-preview.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");
const dest = path.join(root, "preview");
fs.rmSync(out, { recursive: true, force: true });
execSync("npx next build", { stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_STATIC_PREVIEW: "1" } });
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(out, dest, { recursive: true });
// Artifact hosting reserves names starting with "_", so serve Next's assets from /next instead of /_next.
fs.renameSync(path.join(dest, "_next"), path.join(dest, "next"));

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
let n = 0;
for (const file of walk(dest)) {
  const rel = path.relative(dest, file);
  if (file.endsWith(".html")) {
    const depth = rel.split(path.sep).length - 1;
    let html = fs.readFileSync(file, "utf8");
    html = html.replace(/(\s(?:href|src|content)=")\/(?!\/)/g, "$1");
    html = html.replace(/(\\?["'])\/(_next\/|icon\.svg|opengraph-image|twitter-image|resume\/)/g, "$1$2");
    html = html.replaceAll("_next/static/", "next/static/");
    html = html.replace(/<head>/, `<head><base href="${"../".repeat(depth) || "./"}">`);
    fs.writeFileSync(file, html);
    n++;
  } else if (file.endsWith(".js")) {
    const js = fs.readFileSync(file, "utf8");
    const fixed = js.replaceAll('"/_next/"', '"next/"').replaceAll("/_next/static/", "next/static/");
    if (fixed !== js) fs.writeFileSync(file, fixed);
  }
}
console.log(`Preview ready in ./preview (${n} pages rewritten)`);
