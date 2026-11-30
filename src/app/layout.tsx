import "./globals.css";
import NavBar from "@/components/NavBar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "David Shim — Developer & Musician",
  description:
    "David Shim is a Biomedical Engineering student at the University of Waterloo (B.A.Sc., expected Apr 2028) building data engineering pipelines, EEG/BCI and machine-learning systems — and arranging guitar covers on the side.",
};

const FOOTER_LINKS = [
  { href: "#about", label: "Liner Notes" },
  { href: "#experience", label: "Tour Dates" },
  { href: "#projects", label: "Discography" },
  { href: "#skills", label: "Instruments" },
  { href: "#music", label: "B-Side" },
  { href: "#contact", label: "Encore" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50/50 via-indigo-50/40 to-amber-50/40 dark:from-slate-950 dark:via-[#0a0a1a] dark:to-slate-950 dark:text-slate-100">
        <NavBar />
        <main className="flex-grow">{children}</main>
        <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-amber-900 text-white text-center py-8 border-t border-purple-800">
          <div className="max-w-6xl mx-auto px-4">
            <p className="text-lg font-bold mb-1">David Shim</p>
            <p className="text-purple-200 text-sm mb-4">
              Full-Stack Developer &amp; Musician
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-purple-100 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/DavidShim-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-100 hover:text-white transition-colors"
              >
                Resume
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span aria-hidden="true" className="text-purple-300">♪</span>
              <p className="text-gray-200 text-sm">
                © {new Date().getFullYear()} David Shim. Designed &amp; Built by David Shim.
              </p>
              <span aria-hidden="true" className="text-amber-300">♪</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
