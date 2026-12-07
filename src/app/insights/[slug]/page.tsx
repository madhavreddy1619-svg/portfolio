import type { Metadata } from "next";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticle, getArticles } from "@/lib/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getArticles().map((a) => ({ slug: a.slug }));
  // Next requires at least one param for static export of a dynamic segment; a missing slug 404s.
  return slugs.length ? slugs : [{ slug: "__none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: a.meta.title, description: a.meta.summary, alternates: { canonical: `/insights/${slug}` } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  return (
    <article className="container-page max-w-3xl py-20">
      <Link href="/insights" className="text-sm text-subtle hover:text-fg">← Insights</Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{a.meta.title}</h1>
      <p className="mt-3 font-mono text-xs text-subtle">
        <time dateTime={a.meta.date}>{a.meta.date}</time> · {a.meta.readingMinutes} min read
      </p>
      <div className="article mt-10 space-y-5 leading-relaxed text-muted [&_a]:text-accent [&_code]:font-mono [&_code]:text-[0.85em] [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-line [&_pre]:bg-sunken [&_pre]:p-4 [&_table]:w-full [&_table]:text-sm [&_td]:border-t [&_td]:border-line [&_td]:py-2 [&_th]:text-left [&_th]:text-fg">
        <MDXRemote source={a.content} />
      </div>
    </article>
  );
}
