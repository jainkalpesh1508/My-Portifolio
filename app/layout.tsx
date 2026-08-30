import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalpesh Jain | Senior Shopify Developer",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  },
  description:
    "Portfolio of Kalpesh Jain — Senior Shopify Developer building scalable, high-performing Shopify stores, custom themes, apps, integrations and commerce experiences.",
  keywords: [
    "Shopify Developer",
    "Senior Shopify Developer",
    "Shopify Plus",
    "Shopify Liquid",
    "Shopify App Developer",
    "React Developer",
    "Next.js Developer"
  ],
  openGraph: {
    title: "Kalpesh Jain | Senior Shopify Developer",
    description:
      "Scalable Shopify stores, custom themes, apps, integrations and performance optimization.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}