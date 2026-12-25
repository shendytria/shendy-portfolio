import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shendy Tria Amelyana — Software Engineer & Full-Stack Web Developer",
  description:
    "Portfolio of Shendy Tria Amelyana, Informatics Engineering student at Universitas Airlangga specializing in Go (Golang), ReactJS/Next.js, Laravel, Flutter, PostgreSQL, and enterprise web applications.",
  keywords: [
    "Shendy Tria Amelyana",
    "Software Engineer",
    "Full-Stack Developer",
    "Go Developer",
    "ReactJS",
    "Next.js",
    "Laravel",
    "Universitas Airlangga",
    "Surabaya",
    "Portfolio",
  ],
  openGraph: {
    title: "Shendy Tria Amelyana — Software Engineer Portfolio",
    description:
      "Explore 10+ web, backend, mobile, and enterprise applications built with Go, React/Next.js, Laravel, Flutter, and PostgreSQL.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-slate-900 bg-[#fcfaff] selection:bg-purple-200/70 selection:text-purple-950">
        {children}
      </body>
    </html>
  );
}
