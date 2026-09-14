import Image from "next/image";
import Link from "next/link";
import {
  getContent,
  getUiMessages,
  profile,
  resolveLocale,
  socialLinks,
  withLocale,
} from "@/data";
import { getWritings } from "@/data/writings";

type HomePageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);
  const content = getContent(locale);
  const writings = getWritings(locale).slice(0, 3);
  const introParagraphs = content.introduction
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .slice(0, 2);

  return (
    <div className="space-y-16">
      <section>
        <Image
          src={profile.imagePath}
          alt={profile.fullName}
          width={72}
          height={72}
          priority
          className="h-[72px] w-[72px] rounded-full object-cover"
        />
        <h1 className="mt-6 text-[32px] font-bold leading-tight md:text-4xl">
          {profile.fullName}
        </h1>
        <p className="mt-1 text-muted">
          {profile.roleByLocale[locale]} · {profile.location}
        </p>

        <div className="mt-8 space-y-4 text-[19px] leading-[1.6] text-fg/90">
          {introParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-base">
          <a href={`mailto:${profile.email}`} className="link">
            {ui.home.contactCta}
          </a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer" className="link">
            GitHub
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="link">
            LinkedIn
          </a>
        </div>
      </section>

      <section>
        <h2 className="text-base italic text-muted">{ui.home.writings}</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {writings.map((writing) => (
            <li key={writing.slug}>
              <Link
                href={withLocale(`/writings/${writing.slug}`, locale)}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-bold transition-colors group-hover:text-muted">
                  {writing.title}
                </span>
                <time
                  dateTime={writing.date}
                  className="shrink-0 font-mono text-[13px] text-faint"
                >
                  {writing.date}
                </time>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={withLocale("/writings", locale)}
          className="link mt-5 inline-block text-base text-muted"
        >
          {ui.home.viewAllWritings} →
        </Link>
      </section>
    </div>
  );
}
