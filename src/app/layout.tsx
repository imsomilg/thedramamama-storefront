import { Metadata } from "next"
import Script from "next/script"
import ClientRootLayout from "./ClientRootLayout"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://localhost:8000"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <head>{/* Additional meta tags or styles can go here */}</head>
      <body>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-01KV77EKYC"
          strategy="afterInteractive"
          />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-01KV77EKYC');
            `}
        </Script>
        {/* Google Analytics */}
          
        {/* Meta Pixel Code */}
        <Script id="meta-pixel">
          {
            `!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '615653511418218');
              fbq('track', 'PageView');`
          }
        </Script>
        <noscript>
          {`
            <img height="1" width="1" style="display:none"
            src="https://www.facebook.com/tr?id=615653511418218&ev=PageView&noscript=1"
            />
          `}
        </noscript>
        {/* Meta Pixel Code */}

        {/* Main App Layout */}
        <ClientRootLayout>{props.children}</ClientRootLayout>
      </body>
    </html>
  )
}
