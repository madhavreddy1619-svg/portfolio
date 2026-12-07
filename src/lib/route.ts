/**
 * Internal URL helper.
 * Normal builds return the path unchanged. The static preview build (NEXT_PUBLIC_STATIC_PREVIEW=1)
 * returns paths relative to the site root so the exported files work from any folder;
 * each exported page gets a matching <base href> (see scripts/make-preview.mjs).
 */
export const STATIC_PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

export function route(path: string): string {
  if (!STATIC_PREVIEW || !path.startsWith("/")) return path;
  const [p, hash] = path.split("#");
  const clean = p.replace(/^\/+|\/+$/g, "");
  let out: string;
  if (!clean) out = "index.html";
  else if (/\.[a-z0-9]+$/i.test(clean)) out = clean;
  else out = `${clean}/index.html`;
  return hash !== undefined ? `${out}#${hash}` : out;
}
