import { useTranslation } from 'react-i18next';
import { BadgeCheck, Clock, MapPin } from 'lucide-react';
import { mediaUrl } from '../../lib/media';

const entrancePhoto = mediaUrl('branding/locaux-entree.webp');
const gatePhoto = mediaUrl('branding/locaux-portail.webp');
const signPhoto = mediaUrl('branding/locaux-enseigne.webp');

/** Le siège à Yaoundé-Messa, en vraies photos, avec l'agrément de promoteur affiché sur l'enseigne. */
export const OfficeSection = () => {
  const { t } = useTranslation();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
        <img
          src={gatePhoto}
          alt={t('offices.gateAlt')}
          loading="lazy"
          className="row-span-2 aspect-[3/4] h-full w-full rounded-2xl object-cover"
        />
        <img src={entrancePhoto} alt={t('offices.entranceAlt')} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_60%]" />
        <img src={signPhoto} alt={t('offices.signAlt')} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      </div>
      <div className="lg:col-span-5">
        <h2 className="text-[26px] leading-tight font-bold text-ink sm:text-3xl">{t('offices.title')}</h2>
        <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted">{t('offices.text')}</p>
        <ul className="mt-8 space-y-4">
          <li className="flex gap-3">
            <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cobalt" />
            <span>
              <span className="block font-semibold text-ink">{t('offices.hqLabel')}</span>
              <span className="text-muted">{t('offices.hqAddress')}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <BadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cobalt" />
            <span>
              <span className="block font-semibold text-ink">{t('offices.approvalLabel')}</span>
              <span className="text-muted">{t('offices.approval')}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cobalt" />
            <span className="text-muted">{t('common.hours')}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
