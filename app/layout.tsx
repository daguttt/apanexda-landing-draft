import type { Metadata } from "next";
import { Manrope, Nunito } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apanexda | Fundación",
  description: "Landing page de APANEXDA: acompañamiento integral para niños y jóvenes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${nunito.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
