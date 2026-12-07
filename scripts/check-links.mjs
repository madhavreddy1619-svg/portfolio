#!/usr/bin/env node
/**
 * Crawls the running site and checks every link.
 *   npm run build && npm start   (in another terminal)
 *   npm run check:links            (BASE_URL defaults to http://localhost:3000)
 *
 * Internal links must return 200. GitHub file links are verified through raw.githubusercontent.com,
 * other external links with a GET. LinkedIn blocks automated requests, so it is reported as "skipped".
 */
const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const seen = new Set();
const queue = ["/"];
const external = new Map(); // url -> first page it was found on
const failures = [];

const hrefs = (html) => [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(BASE + path);
  if (res.status !== 200) {
    failures.push(`${res.status} ${path}`);
    continue;
  }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) continue;
  const html = await res.text();
  for (const h of hrefs(html)) {
    if (h.startsWith("mailto:") || h.startsWith("data:")) continue;
    if (h.startsWith("#")) {
      const id = h.slice(1);
      if (id && !html.includes(`id="${id}"`)) failures.push(`missing anchor ${h} on ${path}`);
      continue;
    }
    if (h.startsWith("http")) {
      if (!external.has(h)) external.set(h, path);
      continue;
    }
    const [p, hash] = h.split("#");
    if (p.startsWith("/_next/")) {
      if (!seen.has(p)) queue.push(p);
      continue;
    }
    if (hash && p === "/") {
      const home = await (await fetch(BASE + "/")).text();
      if (!home.includes(`id="${hash}"`)) failures.push(`missing anchor ${h} on ${path}`);
    }
    if (!seen.has(p)) queue.push(p);
  }
}

const toRaw = (u) => {
  const m = u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|tree)\/(.+)$/);
  if (!m) return null;
  return { owner: m[1], repo: m[2], rest: m[3] };
};

let skipped = 0;
for (const [url, from] of external) {
  if (url.includes("linkedin.com")) {
    skipped++;
    continue;
  }
  let target = url;
  const gh = toRaw(url);
  if (gh) {
    // Branch names can contain "/", so try each split point until one resolves.
    const parts = gh.rest.split("/");
    let ok = false;
    for (let i = 1; i <= parts.length && !ok; i++) {
      const branch = parts.slice(0, i).join("/");
      const file = parts.slice(i).join("/") || "README.md";
      const r = await fetch(`https://raw.githubusercontent.com/${gh.owner}/${gh.repo}/${branch}/${file}`, { method: "HEAD" });
      ok = r.ok;
    }
    if (!ok) failures.push(`broken ${url} (on ${from})`);
    continue;
  }
  if (/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(url)) {
    const [, owner, repo] = url.match(/github\.com\/([^/]+)\/([^/]+)/);
    target = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/README.md`;
  }
  try {
    const r = await fetch(target, { method: "GET", redirect: "follow" });
    if (!r.ok) failures.push(`${r.status} ${url} (on ${from})`);
  } catch (e) {
    failures.push(`unreachable ${url} (on ${from}): ${e.message}`);
  }
}

const pages = [...seen].filter((p) => !p.startsWith("/_next/")).length;
console.log(`Checked ${pages} pages and ${external.size} external links (${skipped} LinkedIn link(s) skipped).`);
if (failures.length) {
  console.error(failures.map((f) => `  ✗ ${f}`).join("\n"));
  process.exit(1);
}
console.log("No broken links.");
