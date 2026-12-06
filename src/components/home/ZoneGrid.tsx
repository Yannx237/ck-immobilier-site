import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CITIES, LISTING_TYPES, properties, type City } from '../../data/properties';
import { mediaUrl } from '../../lib/media';

const doualaPhoto = mediaUrl('properties/chambre_douala/WhatsApp Image 2026-07-17 at 18.03.45 (1).webp');
const yaoundePhoto = mediaUrl('properties/general/yaounde-immeuble.webp');
const ouestPhoto = mediaUrl('properties/bangou_auberge/WhatsApp Image 2026-07-25 at 11.10.47.webp');

/** Une photo par ville, différente des couvertures de la grille (jamais le flyer de Bamena). */
const COVER: Record<City, { src: string; position: string }> = {
  Douala: { src: doualaPhoto, position: 'object-[50%_60%]' },
  Yaoundé: { src: yaoundePhoto, position: 'object-[50%_25%]' },
  Ouest: { src: ouestPhoto, position: 'object-center' },
};

const ZONES = CITIES.map((city) => {
  const inCity = properties.filter((p) => p.city === city);
  return {
    city,
    count: inCity.length,
    cover: COVER[city],
    types: LISTING_TYPES.filter((type) => inCity.some((p) => p.listingType === type)),
  };
});

/** Une carte photo par zone ; elle ouvre le catalogue déjà filtré sur la ville. */
export const ZoneGrid = () => {
  const { t } = useTranslation();

  return (
    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
      {ZONES.map(({ city, count, cover, types }) => (
        <Link key={city} to={`/catalogue?city=${encodeURIComponent(city)}`} className="group block">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-mist">
            <img
              src={cover.src}
              alt=""
              loading="lazy"
              className={`size-full object-cover ${cover.position} transition-transform duration-500 ease-ck group-hover:scale-[1.03]`}
            />
          </div>
          <p className="mt-3 text-[17px] font-semibold text-ink group-hover:underline group-hover:underline-offset-4">
            {city === 'Ouest' ? t('home.zoneWest') : city}
          </p>
          <p className="mt-0.5 text-[15px] text-muted">
            {t('home.zoneCount', { count })} · {types.map((type) => t(`listing.${type}`).toLowerCase()).join(', ')}
          </p>
        </Link>
      ))}
    </div>
  );
};
