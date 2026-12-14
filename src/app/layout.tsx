import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MouseGradient from "@/components/effects/MouseGradient";
import ScrollProgress from "@/components/effects/ScrollProgress";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
      </head>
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
