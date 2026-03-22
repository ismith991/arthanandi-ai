import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arthanandi — Smart Trading Intelligence",
  description: "Nepal's most powerful stock market platform. Real-time NEPSE data, AI-driven trade signals, portfolio tracking, and comprehensive market analysis.",
  keywords: ["NEPSE", "Stock Market", "Trading", "AI", "Nepal", "Investment", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
