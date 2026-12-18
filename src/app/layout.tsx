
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
  title: {
    default: "Animo | Pet Care, Made Easy",
    template: "%s | Animo",
  },
  description:
    "Discover trusted veterinarians, grooming professionals and pet daycares. Everything your pet needs, all in one place.",
  applicationName: "Animo",
  keywords: [
    "Animo",
    "pet care",
    "veterinary appointments",
    "pet grooming",
    "pet daycare",
    "pet services",
  ],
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
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
