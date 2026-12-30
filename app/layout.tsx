import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DataProvider } from "@/lib/DataContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://deepmindsoft.tech").replace("://www.", "://");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Deepmind soft | Custom Software, Web & Mobile App Development in Bangladesh",
    template: "%s | Deepmind soft",
  },
  description:
    "Deepmind soft builds reliable custom software, ERP & CRM systems, SaaS platforms, e-commerce websites, and mobile apps for businesses in Dhaka, Bangladesh and worldwide. Technology You Can Trust.",
  keywords: [
    "Deepmind soft",
    "deepmindsoft.tech",
    "Technology You Can Trust",
    "software company in Bangladesh",
    "software development company in Dhaka",
    "custom software development Bangladesh",
    "web development company Bangladesh",
    "mobile app development Bangladesh",
    "ERP software Bangladesh",
    "CRM software Bangladesh",
    "e-commerce website development Bangladesh",
    "bKash Nagad payment integration",
    "SaaS product development",
    "Next.js and React development agency",
    "Flutter app development Dhaka",
    "business automation software Bangladesh",
    "IT solutions Dhaka",
    "software maintenance and support Bangladesh",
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
    title: "Deepmind soft | Custom Software, Web & Mobile App Development",
    description:
      "Trusted software development company in Dhaka, Bangladesh building custom software, ERP, CRM, SaaS, e-commerce websites, and mobile apps.",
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
    title: "Deepmind soft | Custom Software, Web & Mobile Apps",
    description:
      "Custom software, ERP, CRM, SaaS, e-commerce websites, and mobile apps built in Dhaka, Bangladesh.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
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

