import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DataProvider } from "@/lib/DataContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.deepmindsoft.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Deepmind soft | Technology You Can Trust — Enterprise Software Development in Bangladesh",
    template: "%s | Deepmind soft",
  },
  description:
    "Deepmind soft is a top software development company in Dhaka, Bangladesh (UTC+6). We build enterprise custom software, ERP, CRM, SaaS platforms, Flutter mobile apps, Next.js websites, and e-commerce solutions with bKash/Nagad integration.",
  keywords: [
    "Deepmind soft",
    "deepmindsoft",
    "deepmindsoft.tech",
    "Technology You Can Trust",
    "best software company in Bangladesh",
    "software company in Dhaka",
    "top IT company Bangladesh",
    "custom software development Bangladesh",
    "enterprise software development Dhaka",
    "ERP software Bangladesh",
    "deepmind ERP",
    "CRM software development Bangladesh",
    "deepmind CRM",
    "SaaS platform development",
    "e-commerce website development Bangladesh",
    "ShopVault BD",
    "bKash Nagad payment gateway integration",
    "Next.js development company Bangladesh",
    "React development agency Dhaka",
    "Flutter mobile app development Bangladesh",
    "Android iOS app development Dhaka",
    "NGO software development Bangladesh",
    "headless commerce Bangladesh",
    "offshore software development Bangladesh",
    "software maintenance and LTS support Dhaka",
  ],
  authors: [{ name: "Deepmind soft", url: siteUrl }],
  creator: "Deepmind soft",
  publisher: "Deepmind soft",
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Deepmind soft | Technology You Can Trust — Enterprise Software Company",
    description:
      "Premier custom software, ERP, CRM, SaaS, mobile app, and e-commerce development from Dhaka, Bangladesh.",
    url: siteUrl,
    siteName: "Deepmind soft",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Deepmind soft - Technology You Can Trust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepmind soft | Technology You Can Trust",
    description:
      "Enterprise custom software, ERP, CRM, SaaS, and mobile app development from Dhaka, Bangladesh.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-RKNDHHR00K"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-RKNDHHR00K');
            `,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-534LF3PQ');`,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-534LF3PQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <DataProvider>{children}</DataProvider>
      </body>
    </html>
  );
}

