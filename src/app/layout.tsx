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
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Dark is the default: only remove it if the visitor explicitly chose light. Runs before paint, so no light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("stage-mode")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-slate-50 dark:bg-[#0A0E14] dark:text-slate-100">
        <NavBar />
        <main className="flex-grow">{children}</main>
        <footer className="bg-slate-950 text-slate-300 text-center py-8 border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4">
            <p className="text-lg font-bold mb-1">David Shim</p>
            <p className="text-slate-400 text-sm mb-4">
              Full-Stack Developer &amp; Musician
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/DavidShim-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Resume
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span aria-hidden="true" className="text-sky-300">♪</span>
              <p className="text-gray-200 text-sm">
                © {new Date().getFullYear()} David Shim. Designed &amp; Built by David Shim.
              </p>
              <span aria-hidden="true" className="text-cyan-300">♪</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
