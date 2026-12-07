import Link from "@/components/site-link";
import { projects } from "@/content/projects";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn’t exist.</h1>
      <p className="mt-3 max-w-md text-muted">The link may be outdated. Here’s where to go instead:</p>
      <ul className="mt-8 flex flex-wrap gap-2">
        <li><Link href="/" className="btn-primary">Home</Link></li>
        {projects.slice(0, 2).map((p) => (
          <li key={p.slug}><Link href={`/projects/${p.slug}`} className="btn-secondary">{p.name}</Link></li>
        ))}
      </ul>
    </div>
  );
}
