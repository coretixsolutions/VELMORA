import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELMORA — Product Showcase",
  description: "VELMORA product showcase by Coretix Solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}