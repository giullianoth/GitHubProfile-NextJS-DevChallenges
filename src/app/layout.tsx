import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google"; // Importa a fonte do Google
import "./globals.css";

// Configura a fonte
const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Selecione os pesos que você usa
  variable: "--font-be-vietnam-pro", // Define o nome da variável CSS
});

export const metadata: Metadata = {
  title: "GitHub Search - DevChallenges",
  description: "Find users and repositories",
  icons: {
    icon: "/images/favicon.ico"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"className={beVietnamPro.variable}>
      <body style={{ fontFamily: "var(--font-be-vietnam-pro)" }}>
        {children}
      </body>
    </html>
  );
}
