import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { themeInitScript } from "@/components/theme-toggle";

// Computer Modern (the LaTeX typeface), OFL-licensed. See src/fonts/OFL.txt.
const cmuSerif = localFont({
  variable: "--font-cmu-serif",
  display: "swap",
  src: [
    { path: "../fonts/cmu-serif-500-roman.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cmu-serif-500-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/cmu-serif-700-roman.woff2", weight: "700", style: "normal" },
  ],
});

const cmuTypewriter = localFont({
  variable: "--font-cmu-typewriter",
  display: "swap",
  src: [{ path: "../fonts/cmu-typewriter-text-500-roman.woff2", weight: "400", style: "normal" }],
});

export const metadata: Metadata = {
  title: "Thomas Diaconu | Software Engineer",
  description:
    "Software engineer portfolio focused on modern product engineering, AI-assisted development, and craftsmanship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${cmuSerif.variable} ${cmuTypewriter.variable} min-h-screen bg-bg text-fg`}
      >
        <div className="mx-auto flex min-h-screen w-full max-w-[42rem] flex-col px-6">
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>
          <main className="flex-1 pb-20">{children}</main>
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
        </div>
      </body>
    </html>
  );
}
