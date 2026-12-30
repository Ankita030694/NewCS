import type { Metadata } from "next";
import Script from "next/script";
import { Figtree } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import WhatsAppLinkTagger from "@/components/WhatsAppLinkTagger";
import GlobalPopupForm from "@/components/GlobalPopupForm";
import ReCaptchaProvider from "@/components/ReCaptchaProvider";
import MicrosoftClarity from "@/components/MicrosoftClarity";

/** The one font of the whole website; globals.css and site/header.css read this variable. */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CredSettle - India’s Trusted Loan Settlement Company",
  description: "Get legal loan settlement services in India. CredSettle helps you settle credit cards, personal loans, business loans & more.",
  keywords: [
    "loan settlement",
    "debt settlement",
    "credit card settlement",
    "personal loan settlement",
    "RBI compliant settlement",
    "loan settlement company India",
    "debt resolution",
    "OTS settlement",
    "loan settlement services",
    "stop recovery harassment"
  ],
  authors: [{ name: "CredSettle" }],
  creator: "CredSettle",
  publisher: "CredSettle",
  metadataBase: new URL("https://www.credsettle.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/credsettle-logo.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/credsettle-logo.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.credsettle.com",
    siteName: "CredSettle",
    title: "CredSettle - India’s Trusted Loan Settlement Company",
    description: "Get legal loan settlement services in India. CredSettle helps you settle credit cards, personal loans, business loans & more. Stop harassment, get RBI-compliant OTS solutions.",
    images: [
      {
        url: "/credsettle-logo.svg",
        width: 1200,
        height: 630,
        alt: "CredSettle - Legal Loan Settlement Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CredSettle - India’s Trusted Loan Settlement Company",
    description: "Get legal loan settlement services in India. CredSettle helps you settle credit cards, personal loans, business loans & more. Stop harassment, get RBI-compliant OTS solutions.",
    images: ["/credsettle-logo.svg"],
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
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Font Awesome is no longer loaded site-wide; see src/components/FontAwesomeStylesheet.tsx */}
      <head />
      <body
        className={`${figtree.variable} antialiased`}
      >
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            
            const userEmail = localStorage.getItem('credsettle:user_email');
            const userPhone = localStorage.getItem('credsettle:user_phone');
            const userData = {};
            if (userEmail) userData.em = userEmail;
            if (userPhone) userData.ph = userPhone;

            fbq('init', '477133588597367', userData);
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=477133588597367&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <ReCaptchaProvider>
          {children}
          <Analytics />
          <MicrosoftClarity />
          <GlobalPopupForm />
          <WhatsAppWidget />
          <WhatsAppLinkTagger />
        </ReCaptchaProvider>
      </body>
    </html>
  );
}
