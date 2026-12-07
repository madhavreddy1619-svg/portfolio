import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Articles live in src/content/insights/*.mdx.
 * Files starting with "_" (like _template.mdx) and files with `draft: true` are never published.
 */
const DIR = path.join(process.cwd(), "src/content/insights");

export type ArticleMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  relatedProject?: string;
  readingMinutes: number;
};

type Frontmatter = Omit<ArticleMeta, "slug" | "readingMinutes"> & { draft?: boolean };

function read(file: string) {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Frontmatter;
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    meta: { ...fm, tags: fm.tags ?? [], slug: file.replace(/\.mdx$/, ""), readingMinutes: Math.max(1, Math.round(words / 230)) } as ArticleMeta,
    draft: Boolean(fm.draft),
    content,
  };
}

export function getArticles(): ArticleMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map(read)
    .filter((a) => !a.draft)
    .map((a) => a.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string) {
  const file = `${slug}.mdx`;
  if (slug.startsWith("_") || !fs.existsSync(path.join(DIR, file))) return null;
  const a = read(file);
  return a.draft ? null : a;
}
