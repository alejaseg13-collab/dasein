import type { Metadata } from "next";
import localFont from "next/font/local";
import Medicion from "@/components/Medicion";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const redHatDisplay = localFont({
  src: [
    { path: "../public/fonts/red-hat-display/red-hat-display-light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/red-hat-display/red-hat-display-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/red-hat-display/red-hat-display-medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/red-hat-display/red-hat-display-semibold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/red-hat-display/red-hat-display-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-red-hat",
  display: "swap",
});

const swarshDaisy = localFont({
  src: [{ path: "../public/fonts/swarsh-daisy/swarsh-daisy-italic.ttf", weight: "400", style: "italic" }],
  variable: "--font-swarsh-daisy",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${redHatDisplay.variable} ${swarshDaisy.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Medicion />
      </body>
    </html>
  );
}
