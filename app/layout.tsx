import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kai Graduation Photos",
  description:
    "Book graduation photography sessions and explore Kai's portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-6 md:px-10">
          <header className="flex items-center justify-between py-6">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Kai Photos
            </Link>
            <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
              <Link href="/portfolio" className="hover:text-slate-900">
                Portfolio
              </Link>
              <a
                href="https://calendly.com/kaimaifoto/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                Book
              </a>
              <Link href="/#contact" className="hover:text-slate-900">
                Contact
              </Link>
            </nav>
          </header>
          <div className="flex-1">{children}</div>
          <footer className="border-t border-slate-200 py-8 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} Kai Photography. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
