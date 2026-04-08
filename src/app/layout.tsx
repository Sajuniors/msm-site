import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MSM Consulting LLC | Zoho Implementation & Business Automation Experts",
  description:
    "We help companies streamline operations, automate workflows, and scale using the Zoho ecosystem. CRM, SalesIQ, Desk, Marketing Automation, and custom integrations.",
  keywords: [
    "Zoho implementation",
    "Zoho CRM",
    "business automation",
    "Zoho partner",
    "CRM consulting",
    "Zoho SalesIQ",
    "workflow automation",
    "MSM Consulting",
  ],
  openGraph: {
    title: "MSM Consulting LLC | Zoho Implementation & Business Automation",
    description:
      "Expert Zoho implementation and business automation consulting. 50+ active users in production.",
    url: "https://msmconsultoria.com",
    siteName: "MSM Consulting LLC",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://msmconsultoria.com"),
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
