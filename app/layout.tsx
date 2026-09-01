import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DataProvider } from "@/lib/DataContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Deepmind soft | Technology You Can Trust — Enterprise Software Development",
  description:
    "Deepmind soft is a premier software development company in Dhaka, Bangladesh (Asia/Dhaka, UTC+6). We build enterprise custom software, ERP, CRM, SaaS, mobile apps, and e-commerce platforms. 200+ projects delivered.",
  keywords: "deepmind soft, software company bangladesh, custom software dhaka, ERP development bangladesh, CRM development, SaaS, flutter app development, nextjs development, Technology You Can Trust",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Deepmind soft | Technology You Can Trust",
    description: "Enterprise custom software development, ERP, CRM, and cloud platforms from Dhaka, Bangladesh.",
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
      </head>
      <body>
        <DataProvider>{children}</DataProvider>
      </body>
    </html>
  );
}

