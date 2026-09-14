import Link from "next/link";
import { notFound } from "next/navigation";
import { getUiMessages, resolveLocale, withLocale } from "@/data";
import { getWritings, writings } from "@/data/writings";

type WritingPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export function generateStaticParams() {
  return writings.map((writing) => ({ slug: writing.slug }));
}

export default async function WritingDetailPage({
  params,
  searchParams,
}: WritingPageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);
  const writing = getWritings(locale).find((entry) => entry.slug === slug);

  if (!writing) {
    notFound();
  }

  return (
    <article>
      <Link
        href={withLocale("/writings", locale)}
        className="link text-base text-muted"
      >
        ← {ui.nav.writings}
      </Link>
      <header className="mt-8">
        <time dateTime={writing.date} className="font-mono text-[13px] text-faint">
          {writing.date}
        </time>
        <h1 className="mt-2 text-[32px] font-bold leading-tight md:text-4xl">
          {writing.title}
        </h1>
      </header>
      <div className="mt-8 space-y-5 text-[19px] leading-[1.65] text-fg/90">
        <p>{writing.excerpt}</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-[15px] text-faint">
        {ui.writings.addContentHint}
      </p>
    </article>
  );
}
