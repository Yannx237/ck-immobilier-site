import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OfficeSection } from '../components/agency/OfficeSection';
import { VisitTimeline } from '../components/home/VisitTimeline';
import { ZoneGrid } from '../components/home/ZoneGrid';
import { PropertyCard } from '../components/property/PropertyCard';
import { CategoryBar } from '../components/search/CategoryBar';
import { SearchPill } from '../components/search/SearchPill';
import { SeoHead } from '../components/seo/SeoHead';
import { Container } from '../components/ui/Layout';
import { whatsappUrl } from '../config/site';
import { properties } from '../data/properties';

/** Titre de section commun : titre, phrase d'appui facultative et lien « Tout voir » à droite. */
const SectionHeader = ({ title, text, linkTo, linkLabel }: { title: string; text?: string; linkTo?: string; linkLabel?: string }) => (
  <div className="mb-6 flex items-end justify-between gap-4">
    <div>
      <h2 className="text-[22px] font-semibold text-ink">{title}</h2>
      {text && <p className="mt-1 text-[15px] text-muted">{text}</p>}
    </div>
    {linkTo && linkLabel && (
      <Link to={linkTo} className="shrink-0 text-sm font-semibold text-ink underline underline-offset-4 hover:text-cobalt">
        {linkLabel}
      </Link>
    )}
  </div>
);

export const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      <SeoHead title={t('home.metaTitle')} description={t('home.heroText')} path="/" />

      {/* Ouverture : une phrase, puis la recherche, comme sur Airbnb. */}
      <Container className="flex flex-col items-center pt-10 pb-8 text-center sm:pt-14">
        <h1 className="max-w-[20ch] text-[2.1rem] leading-[1.1] font-bold text-ink sm:text-5xl">{t('home.heroTitle')}</h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted">{t('home.heroText')}</p>
        <SearchPill className="mt-8" />
      </Container>

      <div className="sticky top-[72px] z-20 border-b border-line bg-white">
        <Container className="pt-3">
          <CategoryBar />
        </Container>
      </div>

      {/* Tous les biens disponibles, en grille. */}
      <Container className="pt-8 pb-14">
        <SectionHeader title={t('home.listingsTitle')} linkTo="/catalogue" linkLabel={t('home.seeAll')} />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </Container>

      {/* Les trois zones, pour chercher par ville. */}
      <Container className="pb-16 lg:pb-20">
        <SectionHeader title={t('home.zonesTitle')} text={t('home.zonesText')} />
        <ZoneGrid />
      </Container>

      {/* Déroulé d'une visite, même frise que « Ce que nous faisons ». */}
      <section className="border-t border-line">
        <Container className="py-16 lg:py-20">
          <h2 className="text-[26px] leading-tight font-bold text-ink sm:text-3xl">{t('home.visitTitle')}</h2>
          <VisitTimeline />
        </Container>
      </section>

      {/* Les bureaux, en photos. */}
      <section className="border-t border-line">
        <Container className="py-16 lg:py-20">
          <OfficeSection />
        </Container>
      </section>

      {/* Une prochaine action concrète, selon le projet du visiteur. */}
      <section className="border-t border-line bg-cobalt-tint/40">
        <Container className="grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-20">
          <div>
            <h2 className="max-w-[16ch] text-3xl leading-tight font-bold text-ink sm:text-4xl">{t('home.projectTitle')}</h2>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-muted">{t('home.projectText')}</p>
            <p className="mt-6 text-sm text-muted">{t('common.hours')}</p>
          </div>
          <ul className="divide-y divide-cobalt/15 border-y border-cobalt/15">
            {(['buy', 'rent', 'night'] as const).map((project) => (
              <li key={project}>
                <a
                  href={whatsappUrl(t(`home.projectMessages.${project}`))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-24 items-center justify-between gap-4 py-6"
                >
                  <span>
                    <span className="block text-xl font-semibold text-ink group-hover:text-cobalt">{t(`home.projectOptions.${project}.title`)}</span>
                    <span className="mt-1 block text-sm text-muted">{t(`home.projectOptions.${project}.text`)}</span>
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-cobalt transition-colors duration-200 ease-ck group-hover:bg-cobalt group-hover:text-white">
                    <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
};
