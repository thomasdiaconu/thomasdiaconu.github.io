import Link from "next/link";
import { getUiMessages, resolveLocale, withLocale } from "@/data";
import { getWritings } from "@/data/writings";

type WritingsPageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function WritingsPage({ searchParams }: WritingsPageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);
  const writings = getWritings(locale);

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-[32px] font-bold leading-tight md:text-4xl">
          {ui.writings.title}
        </h1>
        <p className="mt-3 text-[17px] leading-7 text-muted">{ui.writings.subtitle}</p>
      </header>

      <ul className="divide-y divide-line border-y border-line">
        {writings.map((writing) => (
          <li key={writing.slug}>
            <Link
              href={withLocale(`/writings/${writing.slug}`, locale)}
              className="group block py-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h2 className="text-xl font-bold transition-colors group-hover:text-muted">
                  {writing.title}
                </h2>
                <time
                  dateTime={writing.date}
                  className="shrink-0 font-mono text-[13px] text-faint"
                >
                  {writing.date}
                </time>
              </div>
              <p className="mt-2 text-[17px] leading-7 text-muted">{writing.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
