import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DAHenterprise | Operational Excellence, Automated",
  description: "We build AI Assistants, deploy Automation, and scale your Digital Presence with precision engineering.",
  keywords: ["AI Assistants", "Automation", "Digital Presence", "Web Development", "Social Media", "AI Agency"],
  authors: [{ name: "DAHenterprise" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "DAHenterprise | Operational Excellence, Automated",
    description: "We build AI Assistants, deploy Automation, and scale your Digital Presence with precision engineering.",
    url: "https://dahenterprise.com",
    siteName: "DAHenterprise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DAHenterprise",
    description: "Operational Excellence, Automated",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
