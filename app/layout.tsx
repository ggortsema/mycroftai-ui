import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MycroftAI | Platform Engineering & Orchestration",
  description:
    "Independent platform engineering, orchestration, developer infrastructure, and AI-assisted systems.",
  icons: {
    icon: "/icon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
