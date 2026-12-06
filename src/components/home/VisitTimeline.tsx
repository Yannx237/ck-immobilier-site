import { useTranslation } from 'react-i18next';
import { FileCheck2, MapPin, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../../config/site';
import { mediaUrl } from '../../lib/media';
import { PortraitTimeline } from '../ui/PortraitTimeline';
import { TextLink } from '../ui/TextLink';

const FIGURES = [
  mediaUrl('branding/visite-whatsapp.webp'),
  mediaUrl('branding/visite-accueil.webp'),
  mediaUrl('branding/visite-documents.webp'),
];
const ICONS = [MessageCircle, MapPin, FileCheck2];

/** « Comment se passe une visite », dans le même style que « Ce que nous faisons ». */
export const VisitTimeline = () => {
  const { t } = useTranslation();
  const steps = t('home.visitSteps', { returnObjects: true }) as { title: string; text: string }[];

  return (
    <PortraitTimeline
      steps={steps.map((step, i) => ({
        ...step,
        image: FIGURES[i],
        icon: ICONS[i],
        action: i === 0 ? <TextLink to={whatsappUrl()}>{t('home.askQuestion')}</TextLink> : undefined,
      }))}
    />
  );
};
