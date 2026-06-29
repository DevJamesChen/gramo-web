import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gramo · AI protein and nutrition coach",
  description:
    "Gramo is your AI nutrition coach. Just describe what you ate, hit your protein goal every day, and share wins with friends.",
  metadataBase: new URL("https://gramo.app"),
  openGraph: {
    title: "Gramo · AI protein and nutrition coach",
    description:
      "Describe your meal, let Gramo AI do the math, and hit your protein goal every day.",
    type: "website",
    url: "https://gramo.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gramo · AI protein and nutrition coach",
    description:
      "Describe your meal, let Gramo AI do the math, and hit your protein goal every day.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background">{children}</body>
    </html>
  );
}
