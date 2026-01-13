import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dentalflow",
  description: "From missed appointments to monthly cashflow",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
