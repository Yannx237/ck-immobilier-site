import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE, whatsappUrl } from '../../config/site';
import { Container } from '../ui/Layout';
import { WhatsAppIcon } from '../ui/icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';

const NAV_LINKS = [
  { key: 'buy', to: '/catalogue?type=SALE' },
  { key: 'rent', to: '/catalogue?type=RENT' },
  { key: 'nights', to: '/catalogue?type=NIGHT' },
  { key: 'agency', to: '/equipe' },
  { key: 'gallery', to: '/galerie' },
  { key: 'contact', to: '/contact' },
] as const;

const LEGAL_LINKS = [
  { key: 'legal', to: '/mentions-legales' },
  { key: 'privacy', to: '/confidentialite' },
  { key: 'ethics', to: '/charte-ethique' },
] as const;

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-sm font-semibold text-ink">{children}</p>
);

export const Footer = () => {
  const { t } = useTranslation();
  const offices = t('contact.offices', { returnObjects: true }) as { city: string; address: string }[];
  const linkClass = 'text-muted transition-colors hover:text-ink hover:underline underline-offset-4';

  return (
    <footer className="border-t border-line bg-mist text-ink">
      <Container className="pt-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-muted">{t('footer.tagline')}</p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-whatsapp px-5 text-[15px] font-medium text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="size-4" />
              {t('common.whatsapp')}
            </a>
          </div>

          <nav aria-label={t('footer.navTitle')} className="md:col-span-2">
            <ColumnTitle>{t('footer.navTitle')}</ColumnTitle>
            <ul className="space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link to={link.to} className={linkClass}>
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <ColumnTitle>{t('contact.title')}</ColumnTitle>
            <ul className="space-y-2.5 text-[15px]">
              {SITE.phones.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`} className={`flex items-center gap-2 ${linkClass}`}>
                    <Phone aria-hidden="true" className="size-4 text-muted" strokeWidth={1.75} />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className={`flex items-center gap-2 ${linkClass}`}>
                  <Mail aria-hidden="true" className="size-4 text-muted" strokeWidth={1.75} />
                  {SITE.email}
                </a>
              </li>
              <li className="pt-1 text-sm text-muted">{t('common.hours')}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <ColumnTitle>{t('contact.officesLabel')}</ColumnTitle>
            <ul className="space-y-3 text-[15px]">
              {offices.map((office) => (
                <li key={office.city} className="flex gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.75} />
                  <span>
                    <span className="font-medium text-ink">{office.city}</span>
                    <span className="block text-sm text-muted">{office.address}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="mt-12 border-t border-line">
        <Container className="flex flex-col gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.key}>
                <Link to={link.to} className={linkClass}>
                  {t(`footer.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6">
            <LanguageSwitch />
            <p>
              © {new Date().getFullYear()} {SITE.name}. {t('footer.rights')}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
};
