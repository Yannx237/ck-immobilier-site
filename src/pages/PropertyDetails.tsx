import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, Heart, KeyRound, MessageCircle, Share, ShieldCheck } from 'lucide-react';
import { MobileContactBar } from '../components/layout/MobileContactBar';
import { ContactPanel } from '../components/property/ContactPanel';
import { ListingRow } from '../components/property/ListingRow';
import { Price } from '../components/property/Price';
import { PropertyFacts } from '../components/property/PropertyFacts';
import { PropertyGallery } from '../components/property/PropertyGallery';
import { PropertyMap } from '../components/property/PropertyMap';
import { SeoHead } from '../components/seo/SeoHead';
import { ButtonLink } from '../components/ui/Button';
import { Container, Section } from '../components/ui/Layout';
import { SITE, absoluteUrl } from '../config/site';
import { getProperty, properties } from '../data/properties';
import { useFavorites } from '../hooks/useFavorites';
import { cn } from '../lib/cn';
import { mediaUrl } from '../lib/media';

const founderPhoto = mediaUrl('branding/colbert_kouatcho.webp');
import { locationLabel, propertyMessage, specLine } from '../lib/property';

const Block = ({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) => (
  <section className={cn('border-b border-line py-8', className)}>
    {title && <h2 className="mb-5 text-[22px] font-semibold text-ink">{title}</h2>}
    {children}
  </section>
);

export const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { isFavorite, toggle } = useFavorites();
  const [copied, setCopied] = useState(false);
  const property = getProperty(id);

  if (!property) {
    return (
      <Section>
        <SeoHead title={t('notFound.metaTitle')} description={t('property.notFoundText')} noIndex />
        <h1 className="text-3xl font-bold text-ink">{t('property.notFoundTitle')}</h1>
        <p className="mt-3 text-muted">{t('property.notFoundText')}</p>
        <ButtonLink to="/catalogue" className="mt-6">
          {t('property.notFoundCta')}
        </ButtonLink>
      </Section>
    );
  }

  const saved = isFavorite(property.id);
  const others = properties.filter((p) => p.id !== property.id);
  const sameCity = others.filter((p) => p.city === property.city);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: property.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* partage annulé par le visiteur */
    }
  };

  // Atouts réels uniquement : le contrôle du titre foncier ne concerne que les biens en vente.
  const highlights = [
    property.listingType === 'SALE' && { icon: ShieldCheck, title: t('property.highlightTitleSale'), text: t('property.highlightTextSale') },
    { icon: KeyRound, title: t('property.highlightTitleDirect'), text: t('property.highlightTextDirect') },
    { icon: MessageCircle, title: t('property.highlightTitleReply'), text: t('property.highlightTextReply') },
  ].filter(Boolean) as { icon: typeof ShieldCheck; title: string; text: string }[];

  const action = 'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink underline-offset-4 hover:bg-mist hover:underline';
  const propertyPath = `/property/${property.id}`;
  const propertyUrl = absoluteUrl(propertyPath);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': property.listingType === 'NIGHT' ? 'LodgingBusiness' : 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: propertyUrl,
    image: property.images.slice(0, 4).map(absoluteUrl),
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.district,
      addressLocality: property.city,
      addressCountry: 'CM',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.coordinates.lat,
      longitude: property.coordinates.lng,
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'XAF',
      availability: 'https://schema.org/InStock',
      url: propertyUrl,
    },
  };

  return (
    <>
      <SeoHead
        title={`${property.title}, ${property.city} — CK Immobilier`}
        description={property.description}
        path={propertyPath}
        image={property.images[0]}
        type="article"
        jsonLd={jsonLd}
      />

      <Container className="pt-6 pb-16 max-md:pb-40 lg:max-w-[1180px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-2xl font-semibold text-ink sm:text-[26px]">{property.title}</h1>
          <div className="-mx-3 flex gap-1">
            <button type="button" onClick={share} className={action}>
              <Share aria-hidden="true" className="size-4" strokeWidth={2} />
              {copied ? t('property.copied') : t('property.share')}
            </button>
            <button type="button" onClick={() => toggle(property.id)} aria-pressed={saved} className={action}>
              <Heart aria-hidden="true" className={cn('size-4', saved && 'fill-cobalt text-cobalt')} strokeWidth={2} />
              {saved ? t('property.saved') : t('property.save')}
            </button>
          </div>
        </div>

        <PropertyGallery title={property.title} images={property.images} />

        <div className="grid gap-x-20 lg:grid-cols-[1fr_380px]">
          <div>
            <Block className="pt-6">
              <p className="text-[22px] font-semibold text-ink max-md:text-lg">
                {t(`listing.${property.listingType}`)} · {locationLabel(property)}
              </p>
              <p className="mt-1 text-muted">{specLine(property, t)}</p>
              <div className="mt-3 lg:hidden">
                <Price property={property} size="lg" />
              </div>
            </Block>

            <Block>
              <div className="flex items-center gap-4">
                <img src={founderPhoto} alt="" className="size-12 rounded-full object-cover object-top" />
                <div>
                  <p className="font-semibold text-ink">{t('property.hostedBy', { name: SITE.founder })}</p>
                  <p className="text-sm text-muted">{t('property.agentRole')}</p>
                </div>
              </div>
            </Block>

            <Block>
              <ul className="space-y-6">
                {highlights.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-5">
                    <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-ink" strokeWidth={1.6} />
                    <div>
                      <p className="font-semibold text-ink">{title}</p>
                      <p className="text-sm text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t('property.description')}>
              <p className="max-w-[65ch] leading-relaxed text-ink">{property.description}</p>
            </Block>

            <Block title={t('property.facts')}>
              <PropertyFacts property={property} />
            </Block>

            <Block title={t('property.features')}>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-4 text-ink">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
                    {feature}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t('property.location')} className="border-b-0">
              <p className="mb-4 text-muted">{locationLabel(property)}</p>
              <PropertyMap properties={[property]} zoom={14} className="h-[360px]" />
            </Block>
          </div>

          <aside className="hidden pt-8 lg:block">
            <div className="sticky top-[96px]">
              <ContactPanel property={property} />
            </div>
          </aside>
        </div>

        <div className="border-t border-line pt-6">
          <ListingRow
            title={sameCity.length > 0 ? t('property.similar', { city: property.city }) : t('property.similarFallback')}
            properties={sameCity.length > 0 ? sameCity : others}
            seeAllTo={`/catalogue?city=${encodeURIComponent(property.city)}`}
          />
        </div>
      </Container>

      <MobileContactBar
        message={propertyMessage(property, t, 'whatsappMessage')}
        summary={<Price property={property} size="sm" />}
      />
    </>
  );
};
