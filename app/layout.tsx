import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Nav from '@/components/Nav';

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

const siteUrl = 'https://b2b.advanc3dinc.com';
const title = 'Production 3D Printing & White-Label Manufacturing | Advanced 3D';
const description = 'Scope short-run and repeat production parts, tooling, and white-label manufacturing with Advanced 3D in Kinston, North Carolina.';

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/', siteName: 'Advanced 3D',
    images: [{ url: '/brand/production-bracket.jpg', alt: '3D-printed reinforced bracket' }] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main id="main" tabIndex={-1}>{children}</main>
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
