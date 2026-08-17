import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restaurant Management System",
  description: "Restaurant Management System using Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="border-b bg-white shadow-sm">
          <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            
            <Link
              href="/"
              className="text-xl font-bold text-gray-900"
            >
              🍽️ Restaurant Manager
            </Link>

            <div className="flex flex-wrap gap-2 text-sm font-medium">
              <Link
                href="/"
                className="rounded-lg px-4 py-2 hover:bg-gray-100"
              >
                SSR Menu
              </Link>

              <Link
                href="/menu"
                className="rounded-lg px-4 py-2 hover:bg-gray-100"
              >
                CSR Menu
              </Link>

              <Link
                href="/api/menu"
                className="rounded-lg px-4 py-2 hover:bg-gray-100"
              >
                API
              </Link>
            </div>

          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}