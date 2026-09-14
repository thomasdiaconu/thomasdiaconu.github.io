import { documents, getUiMessages, resolveLocale, resumeContent } from "@/data";

type ResumePageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function ResumePage({ searchParams }: ResumePageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);

  return (
    <div className="space-y-16">
      <header>
        <h1 className="text-[32px] font-bold leading-tight md:text-4xl">
          {ui.resume.title}
        </h1>
        <p className="mt-3 text-[17px] leading-7 text-muted">{ui.resume.subtitle}</p>
        <a
          href={documents.resume}
          target="_blank"
          rel="noreferrer"
          className="link mt-4 inline-block text-base"
        >
          {ui.resume.openPdf} ↗
        </a>
      </header>

      <section>
        <h2 className="text-base italic text-muted">{ui.resume.experience}</h2>
        <div className="mt-3 divide-y divide-line border-y border-line">
          {resumeContent.experience.map((entry) => (
            <article
              key={`${entry.company}-${entry.period}`}
              className="grid gap-2 py-7 md:grid-cols-[8.5rem_1fr] md:gap-8"
            >
              <p className="font-mono text-[13px] leading-6 text-faint">{entry.period}</p>
              <div>
                <h3 className="text-xl font-bold">{entry.role}</h3>
                <p className="mt-0.5 text-muted">
                  {entry.company} · {entry.location}
                </p>
                <p className="mt-3 font-mono text-[13px] text-faint">
                  {entry.technologies.map((tech) => tech.name).join(" · ")}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-7 text-fg/90 marker:text-faint">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-base italic text-muted">{ui.resume.education}</h2>
        <div className="mt-3 divide-y divide-line border-y border-line">
          {resumeContent.education.map((entry) => (
            <article
              key={`${entry.degree}-${entry.institution}`}
              className="grid gap-2 py-7 md:grid-cols-[8.5rem_1fr] md:gap-8"
            >
              <p className="font-mono text-[13px] leading-6 text-faint">{entry.period}</p>
              <div>
                <h3 className="text-xl font-bold">{entry.degree}</h3>
                <p className="mt-0.5 text-muted">
                  {entry.institution} · {entry.location}
                </p>
                {entry.details.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-7 text-fg/90 marker:text-faint">
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
