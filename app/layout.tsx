import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Montauk by LP Club",
  description: "Coffee, cocktails and good records in Hanoi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
