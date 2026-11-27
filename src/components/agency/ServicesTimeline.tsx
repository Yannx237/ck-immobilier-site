import { useTranslation } from 'react-i18next';
import { BedDouble, Building2, KeyRound } from 'lucide-react';
import salePortrait from '../../assets/branding/services-vente.webp';
import rentalPortrait from '../../assets/branding/services-location.webp';
import hospitalityPortrait from '../../assets/branding/services-auberge.webp';
import { PortraitTimeline } from '../ui/PortraitTimeline';
import { TextLink } from '../ui/TextLink';

const PORTRAITS = [salePortrait, rentalPortrait, hospitalityPortrait];
const ICONS = [Building2, KeyRound, BedDouble];
const DESTINATIONS = ['/catalogue?type=SALE', '/catalogue?type=RENT', '/catalogue?type=NIGHT'];

/** « Ce que nous faisons » : vente, location, auberges. */
export const ServicesTimeline = () => {
  const { t } = useTranslation();
  const services = t('agency.services', { returnObjects: true }) as { title: string; text: string }[];

  return (
    <PortraitTimeline
      steps={services.map((service, i) => ({
        ...service,
        image: PORTRAITS[i],
        icon: ICONS[i],
        action: <TextLink to={DESTINATIONS[i]}>{t(`agency.serviceCta${i}`)}</TextLink>,
      }))}
    />
  );
};
