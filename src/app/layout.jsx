import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "TTRGIG",
  description: "The Truth Revealed. The Gospel Proclaimed. Lives Transformed.",
  icons: {
    icon: "/logo/logo.webp",
    shortcut: "/logo/logo.webp",
    apple: "/logo/logo.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}