import type { Metadata } from "next";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/manrope/latin-600.css";
import "./style.css";

export const metadata: Metadata = {
  title: "MouaCutz • Justin Moua, Barber in Sun Prairie, WI",
  description:
    "Explore cuts by Justin Moua in Sun Prairie, Wisconsin. Browse fades, tapers and textured cuts, then message Justin on Instagram.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
