"use client";

import { useSearchParams } from "next/navigation";
import { getUiMessages, profile, resolveLocale, socialLinks } from "@/data";

export function SiteFooter() {
  const searchParams = useSearchParams();
  const locale = resolveLocale(searchParams.get("lang") ?? undefined);
  const ui = getUiMessages(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-8">
      <div className="flex flex-col gap-3 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.fullName}
        </p>
        <div className="flex flex-wrap gap-5">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-fg">
            {ui.footer.email}
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            {ui.footer.github}
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            {ui.footer.linkedin}
          </a>
        </div>
      </div>
    </footer>
  );
}
