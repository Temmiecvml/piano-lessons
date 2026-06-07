import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pop Ballad Piano & Expressive Song Learning Plan",
  description:
    "A 12-week practical curriculum for expressive pop ballad and worship piano."
};

const nav = [
  ["/", "Home"],
  ["/strategy", "Strategy"],
  ["/curriculum", "Curriculum"],
  ["/practice", "Practice"],
  ["/videos", "Videos"],
  ["/progressions", "Progressions"],
  ["/voicings", "Voicings"],
  ["/left-hand", "Left Hand"],
  ["/target-songs", "Target Songs"],
  ["/recording", "Recording"],
  ["/glossary", "Glossary"]
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            Piano Transition Portal
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {nav.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
