import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MouseGradient from "@/components/effects/MouseGradient";
import ScrollProgress from "@/components/effects/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZENTAR DIGITAL | AI Automation & Digital Transformation",
  description:
    "Transform your business with AI-powered automation solutions. ZENTAR DIGITAL delivers cutting-edge AI voice agents, chatbots, CRM automation, and digital transformation services.",
  keywords: [
    "AI automation",
    "digital transformation",
    "AI voice agents",
    "chatbots",
    "CRM automation",
    "business automation",
  ],
  openGraph: {
    title: "ZENTAR DIGITAL | AI Automation & Digital Transformation",
    description:
      "Transform your business with AI-powered automation solutions.",
    type: "website",
    locale: "en_US",
    siteName: "ZENTAR DIGITAL",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZENTAR DIGITAL | AI Automation & Digital Transformation",
    description:
      "Transform your business with AI-powered automation solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen relative">
        <ClientProviders>
          {/* Noise texture overlay */}
          <div className="noise-overlay" />

          {/* Premium cursor gradient */}
          <MouseGradient />

          {/* Scroll progress bar */}
          <ScrollProgress />

          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
