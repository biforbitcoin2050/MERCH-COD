import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merch COD",
  description: "Dashboard for COD e-commerce operations"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
