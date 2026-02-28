import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "businesspage.ng",
  description: "One-page business pages in minutes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <header className="border-b">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold">businesspage.ng</Link>
            <nav className="flex items-center gap-3 text-sm">
              <Link href="/templates" className="hover:underline">Templates</Link>
              <Link href="/auth/login" className="rounded-lg border px-3 py-1.5 hover:bg-slate-50">Login</Link>
              <Link href="/auth/register" className="rounded-lg bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-800">Create Account</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t mt-12">
          <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
            © {new Date().getFullYear()} businesspage.ng — Built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}
