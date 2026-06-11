import type { Metadata } from "next";
import { Inter, Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";
import { RootProviders } from "./RootProviders";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "ANIT AGENCY | We Don't Just Market Brands. We Build Them.",
  description:
    "Anti-Agency is your brand-building partner for websites, branding, social media, video production, and AI-powered content systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${caveat.variable}`}
    >
      <body className="font-sans bg-[#fff8ef] text-[#211713] antialiased selection:bg-red-200 selection:text-[#211713] cursor-none">
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
