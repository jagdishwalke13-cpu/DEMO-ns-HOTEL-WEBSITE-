import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getHeroMediaAvailability } from "@/lib/media";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(HOTEL_CONFIG.domain.url),
  title: {
    default: `${HOTEL_CONFIG.brand.fullName} | Boutique Hotel in ${HOTEL_CONFIG.brand.city}`,
    template: `%s | ${HOTEL_CONFIG.brand.fullName}`,
  },
  description: `${HOTEL_CONFIG.brand.fullName} in Shraddhanand Peth, South Ambazari Road, Nagpur. Featuring ${HOTEL_CONFIG.inventory.totalRooms} rooms across Suite, Business Twin Bed, Oak, and Maple categories, fine dining, and a 50-person conference hall.`,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${HOTEL_CONFIG.brand.fullName} | ${HOTEL_CONFIG.brand.tagline}`,
    description: `${HOTEL_CONFIG.brand.fullName} in Nagpur, Maharashtra — ${HOTEL_CONFIG.inventory.totalRooms} curated rooms, fine dining restaurant, and a 50-person conference hall.`,
    url: "/",
    siteName: HOTEL_CONFIG.brand.fullName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: HOTEL_CONFIG.media.heroDesktopPoster,
        width: 1920,
        height: 1080,
        alt: `${HOTEL_CONFIG.brand.fullName} exterior in ${HOTEL_CONFIG.brand.city}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOTEL_CONFIG.brand.fullName} | ${HOTEL_CONFIG.brand.tagline}`,
    description: `Boutique hospitality on South Ambazari Road, Nagpur — ${HOTEL_CONFIG.inventory.totalRooms} rooms, fine dining, and conference facilities.`,
    images: [HOTEL_CONFIG.media.heroDesktopPoster],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const mediaAvailability = getHeroMediaAvailability();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} bg-[#080808]`}
    >
      <body className="flex min-h-screen flex-col bg-[#080808] text-[#F5F1E8] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[2px] focus:bg-[#C69A43] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#080808]"
        >
          Skip to main content
        </a>

        <Header logoAvailable={mediaAvailability.logoAvailable} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer logoAvailable={mediaAvailability.logoAvailable} />
      </body>
    </html>
  );
}
