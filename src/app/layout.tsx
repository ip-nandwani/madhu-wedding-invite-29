import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins, Great_Vibes, Tiro_Devanagari_Hindi, Cinzel, Pinyon_Script, Lora } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari"],
  weight: ["400"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${cormorant.variable} ${poppins.variable} ${greatVibes.variable} ${tiro.variable} ${cinzel.variable} ${pinyon.variable} ${lora.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
