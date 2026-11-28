import type { Metadata } from "next";
import { Nunito_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frosted Bloom | Custom cakes baked fresh in Dhaka",
  description:
    "Small-batch birthday, wedding and anniversary cakes baked to order in Dhaka. Browse our cakes or design your own.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
