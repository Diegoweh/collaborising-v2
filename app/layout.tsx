import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { RevealObserver } from "./components/reveal-observer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.collaborising.org"),
  title: {
    default: "Collaborising | Build lasting stability, clarity, and peace",
    template: "%s | Collaborising",
  },
  description:
    "Collaborising equips individuals and families to rise through financial education, spiritual alignment, and restorative renewal. A 501(c)(3) nonprofit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <SiteHeader />
        <main id="top" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
