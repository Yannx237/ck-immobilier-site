import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SITE, absoluteUrl } from '../../config/site';
import { mediaUrl } from '../../lib/media';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | null;
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

const upsertCanonical = (href: string | null) => {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  if (!existing) document.head.appendChild(link);
};

const upsertJsonLd = (payload: string | null) => {
  const existing = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld="page"]');
  if (!payload) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-jsonld', 'page');
  script.textContent = payload;
  if (!existing) document.head.appendChild(script);
};

/** Synchronise titre, balises Open Graph/Twitter, URL canonique et Schema.org par route. */
export const SeoHead = ({
  title,
  description,
  path,
  image = mediaUrl('branding/logo.png'),
  type = 'website',
  noIndex = false,
  jsonLd,
}: SeoHeadProps) => {
  const { i18n } = useTranslation();
  const locale = i18n.language.startsWith('en') ? 'en_US' : 'fr_CM';
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    document.title = title;

    const resolvedImage = absoluteUrl(image || mediaUrl('branding/logo.png'));
    const canonical = noIndex || path === undefined
      ? null
      : path === '/'
        ? `${SITE.url}/`
        : absoluteUrl(path);

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE.name);
    upsertMeta('property', 'og:locale', locale);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', resolvedImage);
    if (canonical) {
      upsertMeta('property', 'og:url', canonical);
    } else {
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    upsertCanonical(canonical);
    upsertJsonLd(serializedJsonLd);

    return () => {
      upsertJsonLd(null);
    };
  }, [title, description, path, image, type, noIndex, locale, serializedJsonLd]);

  return null;
};
