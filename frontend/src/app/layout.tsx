import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RentaCar",
  description: "Best customer service",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // biome-ignore lint/a11y/useValidLang: "bs" is a valid BCP 47 code (Bosnian)
    <html lang="bs" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
