import type { Metadata } from "next";

import "./globals.css";
import { AuthProvider } from "../store";

export const metadata: Metadata = {
  title: "Next.js Auth Template",
  description:
    "Authentication template with login, register, and protected routes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
