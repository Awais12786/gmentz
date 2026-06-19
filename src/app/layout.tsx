import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David J. Shestokas | The People's Lawyer",
  description: "Over 38 years of experience. Attorney, Arbitrator, and Author of Constitutional Sound Bites dedicated to upholding American liberty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
