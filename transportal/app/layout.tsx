import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRANSPORTAL",
  description: "Cross-chain crypto transfer portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}