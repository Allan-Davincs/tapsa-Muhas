import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "../src/index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  icons: {
    icon: { url: "/images/tapsa-day/tapsa-logo.jpeg", type: "image/jpeg" },
  },
  title: {
    default: "TAPSA MUHAS — Tanzania Pharmaceutical Students' Association",
    template: "%s | TAPSA MUHAS",
  },
  description:
    "Official portal of the Tanzania Pharmaceutical Students' Association - MUHAS Chapter, featuring lecture notes, books, news, events, gallery, and chapter information.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
