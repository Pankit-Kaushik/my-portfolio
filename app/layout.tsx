import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import favicon from "./favicon.png";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Jatin Attri | AI & Full Stack Developer",
  icons: {
    icon: [{ url: favicon.src, type: "image/png", sizes: "any" }],
    shortcut: favicon.src,
    apple: favicon.src,
  },
  description:
    "Portfolio of Jatin Attri — Next.js, MERN stack, AI tooling, and production-ready web experiences. MCA student and UI/UX enthusiast.",
  keywords: [
    "Jatin Attri",
    "Full Stack Developer",
    "Next.js",
    "MERN",
    "AI Developer",
    "Portfolio",
  ],
  authors: [{ name: "Jatin Attri" }],
  openGraph: {
    title: "Jatin Attri | AI & Full Stack Developer",
    description:
      "Professional developer portfolio showcasing projects, experience, and skills.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jatin Attri",
  jobTitle: "AI & Full Stack Developer",
  url: "https://linkedin.com/in/jatinattri001",
  sameAs: ["https://linkedin.com/in/jatinattri001"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
