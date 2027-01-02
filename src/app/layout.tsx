import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { FACEBOOK_URL, SITE_NAME, SITE_URL } from "@/lib/site";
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

const TITLE = "Thuê xe 4, 7 chỗ có tài xế tại Tây Ninh | Thanh Nhân";
const DESCRIPTION =
  "Thuê xe 4 chỗ, 7 chỗ có tài xế tại Tây Ninh. Đi sân bay, TP.HCM, Núi Bà Đen, du lịch gia đình. Đón tận nơi, gọi 0903 383 234 để nhận báo giá.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Thanh Nhân",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image" },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Dịch vụ du lịch Thanh Nhân",
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+84903383234",
  image: `${SITE_URL}/images/og.png`,
  logo: `${SITE_URL}/images/ic_logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Đường 781, ấp Xóm Ruộng, xã Trí Bình",
    addressRegion: "Tây Ninh",
    addressCountry: "VN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 11.299185, longitude: 106.018898 },
  areaServed: { "@type": "AdministrativeArea", name: "Tây Ninh" },
  sameAs: [FACEBOOK_URL],
  makesOffer: ["Thuê xe 4 chỗ có tài xế", "Thuê xe 7 chỗ có tài xế"].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" href="/images/ic_logo.png" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
