import Link from "@/components/site-link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-10 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link href="/#projects" className="hover:text-fg">Projects</Link></li>
          <li><Link href="/insights" className="hover:text-fg">Insights</Link></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a></li>
          {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a></li>}
        </ul>
      </div>
    </footer>
  );
}
