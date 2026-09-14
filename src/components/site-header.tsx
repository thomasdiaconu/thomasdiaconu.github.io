"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  availableLocales,
  getUiMessages,
  navigation,
  profile,
  resolveLocale,
  withLocale,
} from "@/data";
import { ThemeToggle } from "@/components/theme-toggle";

const languageLabels: Record<string, string> = {
  en: "English",
  fr: "Français",
  ro: "Română",
  de: "Deutsch",
};

export function SiteHeader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = resolveLocale(searchParams.get("lang") ?? undefined);
  const ui = getUiMessages(locale);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!languageMenuOpen) return;

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLanguageMenuOpen(false);
    };
    const onClickOutside = (event: MouseEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setLanguageMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onEscape);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [languageMenuOpen]);

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-10 md:py-14">
      <Link
        href={withLocale("/", locale)}
        className="text-lg font-bold text-fg"
      >
        {profile.fullName}
      </Link>

      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base"
      >
        {navigation
          .filter((item) => item.path !== "/")
          .map((item) => {
            const active =
              pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                href={withLocale(item.path, locale)}
                className={`transition-colors ${
                  active ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {ui.nav[item.key]}
              </Link>
            );
          })}

        <div ref={languageMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setLanguageMenuOpen((open) => !open)}
            aria-label="Select language"
            aria-expanded={languageMenuOpen}
            className="font-mono text-[13px] uppercase tracking-wide text-muted transition-colors hover:text-fg"
          >
            {locale}
          </button>

          {languageMenuOpen ? (
            <div className="absolute right-0 top-[calc(100%+10px)] z-50 min-w-32 rounded-md border border-line bg-bg p-1 shadow-sm">
              {availableLocales.map((entry) => (
                <Link
                  key={entry}
                  href={withLocale(pathname, entry)}
                  onClick={() => setLanguageMenuOpen(false)}
                  className={`block rounded px-2.5 py-1.5 text-sm transition-colors ${
                    locale === entry
                      ? "bg-surface text-fg"
                      : "text-muted hover:bg-surface hover:text-fg"
                  }`}
                >
                  {languageLabels[entry]}
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <ThemeToggle />
      </nav>
    </header>
  );
}
