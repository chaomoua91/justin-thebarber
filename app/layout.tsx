import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./style.css";

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font",
});

export const metadata: Metadata = {
  title: "MouaCutz • Justin Moua, Barber in Sun Prairie, WI",
  description:
    "Explore cuts by Justin Moua in Sun Prairie, Wisconsin. Browse fades, tapers and textured cuts, then message Justin on Instagram.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={instrument.variable}>
      <body>{children}</body>
    </html>
  );
}
