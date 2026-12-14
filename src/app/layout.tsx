import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ZENTAR DIGITAL — Hindi & English AI Call and WhatsApp Automation",
  description:
    "24/7 Hindi & English AI Voice Receptionist, missed-call WhatsApp follow-up, and old-quote reactivation for Indian HVAC, solar, plumbing, and home service businesses. Etawah, UP.",
  keywords: [
    "AI automation India",
    "Hindi AI voice agent",
    "WhatsApp automation home services",
    "HVAC solar plumbing lead automation",
    "missed call WhatsApp reply India",
    "ZENTAR DIGITAL Etawah",
  ],
  openGraph: {
    title: "ZENTAR DIGITAL — AI Call & WhatsApp Automation for Indian Trades",
    description:
      "Answer every call in Hindi or English, reply to missed inquiries on WhatsApp in under 30 seconds, and reactivate silent quotes.",
    type: "website",
    locale: "en_IN",
    siteName: "ZENTAR DIGITAL",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZENTAR DIGITAL — AI Call & WhatsApp Automation for Indian Trades",
    description:
      "24/7 Hindi & English AI Voice Receptionist, WhatsApp lead follow-up, and CRM automation.",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen">
        <ClientProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
