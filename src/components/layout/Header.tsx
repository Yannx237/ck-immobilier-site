import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Phone, X } from 'lucide-react';
import { PRIMARY_PHONE, whatsappUrl } from '../../config/site';
import { cn } from '../../lib/cn';
import { ButtonAnchor } from '../ui/Button';
import { Container } from '../ui/Layout';
import { WhatsAppIcon } from '../ui/icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';

const NAV = [
  { key: 'buy', to: '/catalogue?type=SALE', match: { path: '/catalogue', type: 'SALE' } },
  { key: 'rent', to: '/catalogue?type=RENT', match: { path: '/catalogue', type: 'RENT' } },
  { key: 'nights', to: '/catalogue?type=NIGHT', match: { path: '/catalogue', type: 'NIGHT' } },
  { key: 'agency', to: '/equipe', match: { path: '/equipe' } },
  { key: 'gallery', to: '/galerie', match: { path: '/galerie' } },
  { key: 'contact', to: '/contact', match: { path: '/contact' } },
] as const;

export const Header = () => {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const type = new URLSearchParams(search).get('type');

  const isActive = (match: (typeof NAV)[number]['match']) =>
    pathname === match.path && (!('type' in match) || match.type === type);

  const close = () => setOpen(false);

  return (
    // Barre flottante en pilule ; la zone garde 72 px de haut pour les barres collantes situées dessous.
    <header className="sticky top-0 z-40 h-[72px] bg-white pt-3">
      <Container>
        <div className="flex h-14 items-center justify-between gap-4 rounded-full border border-line bg-white/95 pr-2 pl-5 shadow-[0_6px_24px_rgb(0_0_0/0.08)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
          <Logo onClick={close} />

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    aria-current={isActive(item.match) ? 'page' : undefined}
                    className={cn(
                      'block rounded-full px-4 py-2 text-[15px] transition-colors duration-200',
                      isActive(item.match) ? 'bg-cobalt-tint font-medium text-cobalt' : 'text-ink/75 hover:bg-mist hover:text-ink',
                    )}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Sur mobile, la barre de contact en bas d'écran prend le relais. */}
            <div className="hidden md:block">
              <ButtonAnchor href={whatsappUrl()} size="md" icon={<WhatsAppIcon className="size-4" />} className="h-10! rounded-full!">
                {t('common.whatsapp')}
              </ButtonAnchor>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
              className="flex size-10 items-center justify-center rounded-full text-ink hover:bg-mist lg:hidden"
            >
              {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Principal" className="lg:hidden">
          <Container className="mt-2">
            <div className="flex flex-col gap-1 rounded-3xl border border-line bg-white p-3 shadow-[0_12px_32px_rgb(0_0_0/0.12)]">
            {NAV.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={close}
                aria-current={isActive(item.match) ? 'page' : undefined}
                className={cn(
                  'rounded-2xl px-4 py-3 text-lg',
                  isActive(item.match) ? 'bg-cobalt-tint font-medium text-cobalt' : 'text-ink hover:bg-mist',
                )}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-line px-4 pt-3 pb-1">
              <a href={`tel:${PRIMARY_PHONE.tel}`} className="flex items-center gap-2 font-medium text-ink">
                <Phone className="size-4" strokeWidth={1.75} />
                {PRIMARY_PHONE.display}
              </a>
              <LanguageSwitch />
            </div>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
};
