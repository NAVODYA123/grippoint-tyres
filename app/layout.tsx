import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GripPoint Tyres | Concept Project",
  description:
    "GripPoint Tyres is a fictional tyre shop concept project with services, catalogue and tyre size guidance.",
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
