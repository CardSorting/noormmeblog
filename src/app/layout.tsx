import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NOORMME - The NO-ORM for Normies",
  description: "SQLite automation so simple, even normies can use it. Because who needs an ORM when you can have NO-ORM?",
  keywords: ["SQLite", "ORM", "TypeScript", "Database", "Automation", "Kysely"],
  authors: [{ name: "NOORMME Team" }],
  openGraph: {
    title: "NOORMME - The NO-ORM for Normies",
    description: "SQLite automation so simple, even normies can use it. Because who needs an ORM when you can have NO-ORM?",
    type: "website",
    url: "https://noormme.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOORMME - The NO-ORM for Normies",
    description: "SQLite automation so simple, even normies can use it. Because who needs an ORM when you can have NO-ORM?",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
