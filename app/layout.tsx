import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GripPoint Tyres",
  description: "Tyres, fitting and honest advice for every journey.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
