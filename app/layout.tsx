import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Re-Prosociely | Connect with purpose",
  description: "A modern community platform built around meaningful connections."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
