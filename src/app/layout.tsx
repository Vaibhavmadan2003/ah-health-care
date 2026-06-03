import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AH Health Care | Diagnostics & Sleep Study Services | Srinagar, J&K",
  description: "AH Health Care located at Kak Sarai, Shahi Hamdan Complex, opposite Medicare Hospital, Srinagar, J&K 190010. Leading sleep clinic offering comprehensive sleep diagnostics, CPAP/BiPAP services, home-based sleep studies, and 24-hour Holter monitoring with expert care and modern equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
