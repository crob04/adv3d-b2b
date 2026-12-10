import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Nav from '@/components/Nav';

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

const siteUrl = 'https://b2b.advanc3dinc.com';
const title = 'Contract 3D Printing in North Carolina | Advanced 3D';
const description = 'Production and contract 3D printing made in Kinston, North Carolina: HP Multi Jet Fusion parts, bridge production, jigs and fixtures, and white-label 3D printing.';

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
                document.addEventListener('click', function (event) {
                  var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
                  if (!link) return;
                  var href = link.getAttribute('href') || '';
                  if (href.indexOf('mailto:') === 0) {
                    gtag('event', 'email_click', { page_location: location.href });
                  } else if (href.indexOf('tel:') === 0) {
                    gtag('event', 'phone_click', { page_location: location.href });
                  } else if (link.hostname !== location.hostname && (link.pathname.indexOf('/contact-us') === 0 || link.pathname.indexOf('/request-a-quote') === 0)) {
                    gtag('event', 'contact_form_click', { page_location: location.href, link_url: link.href });
                  }
                }, true);
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
