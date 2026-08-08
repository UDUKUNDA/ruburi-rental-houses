import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Ruburi Rental Houses - Amazu yo Gukodesha",
  description: "Ruburi Rental Houses - Amazu meza yo gukodesha muri Susa",
  keywords: "ruburi, rental houses, amazu, gukodesha, Rwanda",
  authors: [{ name: "Ruburi Rental Houses" }],
  viewport:
    "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes",
  themeColor: "#F57C00",
};

export default function RootLayout({ children }) {
  return (
    <html lang="rw" className="scroll-smooth">
      <body className={inter.className}>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
