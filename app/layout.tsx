import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://sebastianstaropoli.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sebastian Staropoli — Web Developer | IT Support",
  description:
    "Web Developer y Técnico en Soporte IT con formación en electrónica. Desarrollo sitios y aplicaciones web para clientes y brindo soporte técnico de hardware, software y redes. Buenos Aires, Argentina.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Sebastian Staropoli — Web Developer | IT Support",
    description:
      "Web Developer y Técnico en Soporte IT con formación en electrónica. Desarrollo web para clientes y soporte técnico de hardware, software y redes.",
    siteName: "Sebastian Staropoli",
    locale: "es_AR",
  },
  twitter: {
    card: "summary",
    title: "Sebastian Staropoli — Web Developer | IT Support",
    description:
      "Web Developer y Técnico en Soporte IT con formación en electrónica. Buenos Aires, Argentina.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-background font-sans text-text">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
