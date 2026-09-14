import { getUiMessages, profile, resolveLocale, socialLinks } from "@/data";

type ContactPageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const ui = getUiMessages(locale);
  const hasBooking = Boolean(profile.bookingUrl.trim());

  const channels = [
    { label: ui.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    {
      label: ui.contact.github,
      value: socialLinks.github.replace("https://", ""),
      href: socialLinks.github,
    },
    {
      label: ui.contact.linkedin,
      value: socialLinks.linkedin.replace("https://", "").replace(/\/$/, ""),
      href: socialLinks.linkedin,
    },
  ];

  return (
    <div className="space-y-16">
      <header>
        <h1 className="text-[32px] font-bold leading-tight md:text-4xl">
          {ui.contact.title}
        </h1>
        <p className="mt-3 text-[17px] leading-7 text-muted">{ui.contact.subtitle}</p>
      </header>

      <dl className="divide-y divide-line border-y border-line">
        {channels.map((channel) => (
          <div
            key={channel.label}
            className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
          >
            <dt className="text-base italic text-muted">{channel.label}</dt>
            <dd>
              <a
                href={channel.href}
                target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="link text-[15px]"
              >
                {channel.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="text-base italic text-muted">{ui.contact.calendar}</h2>
        <p className="mt-3 leading-7 text-fg/90">
          <a
            href={
              hasBooking
                ? profile.bookingUrl
                : `mailto:${profile.email}?subject=1:1%20booking%20request`
            }
            target={hasBooking ? "_blank" : undefined}
            rel="noreferrer"
            className="link"
          >
            {hasBooking ? ui.contact.openBooking : ui.contact.requestByEmail}
            {hasBooking ? " ↗" : ""}
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-base italic text-muted">{ui.contact.courses}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[17px] leading-7 text-fg/90 marker:text-faint">
          <li>{ui.contact.coursesLine1}</li>
          <li>{ui.contact.coursesLine2}</li>
          <li>{ui.contact.coursesLine3}</li>
        </ul>
        <a
          href={`mailto:${profile.email}?subject=Tutoring%20request`}
          className="link mt-4 inline-block text-base"
        >
          {ui.contact.askTutoring}
        </a>
      </section>
    </div>
  );
}
