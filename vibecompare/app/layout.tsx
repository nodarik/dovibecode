import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VibeCompare - Find the best vibe coding tool for your project",
  description: "Compare and discover the best coding tools, IDEs, and development environments. Vote, favorite, and find your perfect development setup.",
  keywords: "coding tools, IDE, development environment, programming, developers",
  authors: [{ name: "VibeCompare" }],
  openGraph: {
    title: "VibeCompare - Find the best vibe coding tool for your project",
    description: "Compare and discover the best coding tools, IDEs, and development environments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          defaultTheme="system"
          storageKey="vibecompare-theme"
        >
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
