import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_URL = 'https://getpurusclean.com';

interface PageMeta {
  title: string;
  description: string;
}

/**
 * One title and description per route. Without these every page shared the
 * title from index.html, so all nine competed as one entry in search results.
 */
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Purus Clean | Cleaning Services in the West Midlands',
    description:
      'Cleaning for homes, businesses and rental properties across the West Midlands. Tell us what you need and we will come back with a quote.',
  },
  '/services': {
    title: 'Our Services | Purus Clean',
    description:
      'Regular domestic cleaning, deep cleans, end-of-tenancy, carpet and upholstery, and commercial cleaning across the West Midlands.',
  },
  '/homes': {
    title: 'Home Cleaning | Purus Clean',
    description:
      'Regular and one-off cleaning for homes across the West Midlands, worked around your week and finished to the same standard every visit.',
  },
  '/workplaces': {
    title: 'Office & Commercial Cleaning | Purus Clean',
    description:
      'Office, retail and commercial cleaning across the West Midlands, scheduled around your opening hours so the place is ready before you arrive.',
  },
  '/feed': {
    title: 'Our Work | Purus Clean',
    description: 'Recent cleans and updates from the Purus Clean team across the West Midlands.',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | Purus Clean',
    description:
      'How our cleaning works: booking, access, products, scheduling and what happens if something is not right.',
  },
  '/contact': {
    title: 'Contact Us | Purus Clean',
    description:
      'Tell us about your property and what you need cleaning. Send an enquiry, call, or message us on WhatsApp for a quote.',
  },
  '/privacy': {
    title: 'Privacy Policy | Purus Clean',
    description: 'How Purus Clean collects, uses and protects your personal data.',
  },
  '/terms': {
    title: 'Terms of Use | Purus Clean',
    description: 'The terms on which you may use the Purus Clean website.',
  },
};

const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
};

/** Keeps the document head in step with the current route. */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname];
    if (!meta) return;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', SITE_URL + pathname);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = SITE_URL + pathname;
  }, [pathname]);
}
