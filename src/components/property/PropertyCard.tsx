import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Heart, ShieldCheck } from 'lucide-react';
import type { Property } from '../../data/properties';
import { useFavorites } from '../../hooks/useFavorites';
import { cn } from '../../lib/cn';
import { formatAmount, formatEuro } from '../../lib/format';

interface PropertyCardProps {
  property: Property;
  highlighted?: boolean;
  onHover?: (id: string | null) => void;
  className?: string;
}

const MAX_PHOTOS = 5;

/** Carte d'annonce à la manière d'Airbnb : photos qui défilent, favori, puis quatre lignes de texte. */
export const PropertyCard = ({ property, highlighted, onHover, className }: PropertyCardProps) => {
  const { t } = useTranslation();
  const { isFavorite, toggle } = useFavorites();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = property.images.slice(0, MAX_PHOTOS);
  const saved = isFavorite(property.id);
  const unit = t(`priceUnit.${property.listingType}`);

  const go = (e: MouseEvent, step: number) => {
    e.preventDefault();
    const el = track.current;
    if (!el) return;
    const next = Math.min(Math.max(index + step, 0), photos.length - 1);
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const arrow =
    'absolute top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm opacity-0 transition-[opacity,transform] duration-200 ease-ck group-hover:opacity-100 focus-visible:opacity-100 hover:scale-105';

  return (
    <article
      className={cn('group', className)}
      onMouseEnter={onHover && (() => onHover(property.id))}
      onMouseLeave={onHover && (() => onHover(null))}
    >
      <Link to={`/property/${property.id}`} className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt">
        <div className={cn('relative aspect-[20/19] overflow-hidden rounded-xl bg-mist', highlighted && 'ring-2 ring-cobalt ring-offset-2')}>
          <div ref={track} onScroll={onScroll} className="scrollbar-none flex size-full snap-x snap-mandatory overflow-x-auto">
            {photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? property.title : ''}
                loading="lazy"
                draggable={false}
                className="size-full shrink-0 snap-center object-cover"
              />
            ))}
          </div>

          {property.listingType === 'SALE' && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[13px] font-semibold text-ink shadow-sm">
              <ShieldCheck aria-hidden="true" className="size-3.5 text-cobalt" strokeWidth={2.25} />
              {t('home.sealTitle')}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggle(property.id);
            }}
            aria-pressed={saved}
            aria-label={saved ? t('favorites.remove') : t('favorites.add')}
            className="absolute top-3 right-3 p-1 transition-transform duration-200 active:scale-90"
          >
            <Heart
              aria-hidden="true"
              className={cn('size-6 drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]', saved ? 'fill-cobalt text-white' : 'fill-black/40 text-white')}
              strokeWidth={2}
            />
          </button>

          {photos.length > 1 && (
            <>
              {index > 0 && (
                <button type="button" onClick={(e) => go(e, -1)} aria-label={t('property.previousPhoto')} className={cn(arrow, 'left-3')}>
                  <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </button>
              )}
              {index < photos.length - 1 && (
                <button type="button" onClick={(e) => go(e, 1)} aria-label={t('property.nextPhoto')} className={cn(arrow, 'right-3')}>
                  <ChevronRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </button>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1">
                {photos.map((src, i) => (
                  <span key={src} className={cn('size-1.5 rounded-full transition-colors', i === index ? 'bg-white' : 'bg-white/55')} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-3 space-y-0.5 text-[15px] leading-snug">
          <p className="flex items-center justify-between gap-2 font-semibold text-ink">
            <span className="truncate">
              {property.district.split(',')[0]}, {property.city}
            </span>
            <span className="shrink-0 text-sm font-normal text-muted">{t(`listing.${property.listingType}`)}</span>
          </p>
          <p className="truncate text-muted">{property.title}</p>
          <p className="truncate text-muted">
            {property.listingType === 'NIGHT'
              ? property.highlights.join(' · ')
              : `${property.surface} m² · ${t('specs.bedrooms', { count: property.bedrooms })} · ${t('specs.bathrooms', { count: property.bathrooms })}`}
          </p>
          <p className="pt-1 text-ink">
            <span className="font-semibold tabular-nums">{formatAmount(property.price)} FCFA</span>
            {unit && <span className="text-muted"> {unit}</span>}
          </p>
          {property.listingType === 'SALE' && (
            <p className="text-sm text-muted">{t('home.euroHint', { value: formatEuro(property.price) })}</p>
          )}
        </div>
      </Link>
    </article>
  );
};
