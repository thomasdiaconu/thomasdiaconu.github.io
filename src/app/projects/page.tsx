import { documents, getContent, getUiMessages, resolveLocale } from "@/data";

const stripHtml = (value: string): string =>
  value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

type ProjectsPageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);
  const content = getContent(locale);

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-[32px] font-bold leading-tight md:text-4xl">
          {content.PROJECTS_TITLE}
        </h1>
        <p className="mt-3 text-[17px] leading-7 text-muted">{ui.projects.subtitle}</p>
      </header>

      <ul className="divide-y divide-line border-y border-line">
        {content.projects.map((project) => {
          const links = [
            project.github ? { label: "GitHub", href: project.github } : null,
            project.demo ? { label: ui.projects.liveDemo, href: project.demo } : null,
            project.doc
              ? {
                  label: content.REPORT,
                  href:
                    project.doc === "assets/docs/report.pdf"
                      ? documents.report
                      : project.doc,
                }
              : null,
          ].filter((link): link is { label: string; href: string } => link !== null);

          return (
            <li key={project.name} className="py-6">
              <h2 className="text-xl font-bold">{project.name}</h2>
              <p className="mt-2 text-[17px] leading-7 text-muted">
                {stripHtml(project.description)}
              </p>
              {links.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
