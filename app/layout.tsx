import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue, Montserrat } from "next/font/google";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zest & Sting | Premium Hot Sauce",
  description: "Hand-crafted habanero blend for the brave. A vibrant dance of organic peppers and citrus zest that wakes up your soul.",
  keywords: ["hot sauce", "premium", "spicy", "artisan", "gourmet", "habanero", "organic"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Force scroll to top on page load/reload */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              window.scrollTo(0, 0);
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${montserrat.variable} ${spaceGrotesk.variable} antialiased bg-black`}
        suppressHydrationWarning
      >
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
