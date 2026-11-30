'use client';

import { useEffect, useState, type ReactNode } from 'react';

const formUrl = 'https://advanc3dinc.com/contact-us/';
const attribution = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term'];

export function ContactLink({ children, intent, className }: { children: ReactNode; intent: 'production' | 'white_label'; className?: string }) {
  const [href, setHref] = useState(formUrl);

  useEffect(() => {
    const current = new URLSearchParams(window.location.search);
    const target = new URL(formUrl);
    for (const name of attribution) {
      const value = current.get(name);
      if (value && value.length <= 160 && !/[@<>]/.test(value)) target.searchParams.set(name, value);
    }
    setHref(target.toString());
  }, []);

  return <a className={className} href={href} onClick={() => {
    const analytics = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    analytics?.('event', 'campaign_inquiry_click', { inquiry_intent: intent });
  }}>{children}</a>;
}
