import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubLeden - Ledenadministratie voor Sportclubs",
  description: "Simpele ledenadministratie met QR check-in. Contributie bijhouden. Aanwezigheid meten.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
