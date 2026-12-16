import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins, Great_Vibes, Tiro_Devanagari_Hindi, Cinzel, Pinyon_Script, Lora } from "next/font/google";
import "./globals.css";

const cormorant400 = Cormorant_Garamond({
  variable: "--font-cormorant-400",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const cormorant500 = Cormorant_Garamond({
  variable: "--font-cormorant-500",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});
const cormorant600 = Cormorant_Garamond({
  variable: "--font-cormorant-600",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});
const cormorant700 = Cormorant_Garamond({
  variable: "--font-cormorant-700",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

const poppins300 = Poppins({
  variable: "--font-poppins-300",
  subsets: ["latin"],
  weight: "300",
  display: "swap",
});
const poppins400 = Poppins({
  variable: "--font-poppins-400",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const poppins500 = Poppins({
  variable: "--font-poppins-500",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});
const poppins600 = Poppins({
  variable: "--font-poppins-600",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
});

const cinzel400 = Cinzel({
  variable: "--font-cinzel-400",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const cinzel500 = Cinzel({
  variable: "--font-cinzel-500",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});
const cinzel600 = Cinzel({
  variable: "--font-cinzel-600",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const lora400 = Lora({
  variable: "--font-lora-400",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const lora500 = Lora({
  variable: "--font-lora-500",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});
const lora600 = Lora({
  variable: "--font-lora-600",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madhu & Surendra — Reception Invitation | December 2026",
  description:
    "You're cordially invited to celebrate the wedding reception of Madhu Nandwani & Surendra Hotwani. 29 December 2026 | Bhandari Farms & Resort",
  openGraph: {
    title: "Madhu & Surendra — Reception Invitation",
    description:
      "Join us in celebrating the wedding reception of Madhu & Surendra. 29 December 2026 | Bhandari Farms & Resort",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant400.variable} ${cormorant500.variable} ${cormorant600.variable} ${cormorant700.variable} ${poppins300.variable} ${poppins400.variable} ${poppins500.variable} ${poppins600.variable} ${greatVibes.variable} ${tiro.variable} ${cinzel400.variable} ${cinzel500.variable} ${cinzel600.variable} ${pinyon.variable} ${lora400.variable} ${lora500.variable} ${lora600.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
