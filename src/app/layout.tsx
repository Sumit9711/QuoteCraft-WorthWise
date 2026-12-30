import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "QuoteCraft | Price with confidence", template: "%s | QuoteCraft" },
  description: "Calculate a profitable house cleaning price and turn it into a professional quote."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">QuoteCraft<span className="brand-mark">.</span></Link>
            <nav aria-label="Main navigation">
              <Link href="/calculators">Calculators</Link>
              <Link href="/quote-generator">Quote generator</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer"><div className="container">QuoteCraft <span>Pricing clarity for service businesses.</span></div></footer>
      </body>
    </html>
  );
}
