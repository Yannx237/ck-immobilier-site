import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Property } from '../../data/properties';
import { cn } from '../../lib/cn';
import { PropertyCard } from './PropertyCard';

interface ListingRowProps {
  title: string;
  properties: Property[];
  seeAllTo?: string;
}

/** Rangée de biens qui défile horizontalement, avec flèches et lien « Tout voir ». */
export const ListingRow = ({ title, properties, seeAllTo }: ListingRowProps) => {
  const { t } = useTranslation();
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  if (properties.length === 0) return null;
  const arrow =
    'flex size-8 items-center justify-center rounded-full border border-line bg-white text-ink transition-[opacity,box-shadow] hover:shadow-soft disabled:opacity-30 disabled:hover:shadow-none';

  return (
    <section className="py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-[22px] font-semibold text-ink">{title}</h2>
        <div className="flex items-center gap-3">
          {seeAllTo && (
            <Link to={seeAllTo} className="text-sm font-semibold text-ink underline-offset-4 hover:underline">
              {t('home.seeAll')}
            </Link>
          )}
          <div className="hidden gap-2 sm:flex">
            <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={t('catalog.previous')} className={arrow}>
              <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={2.5} />
            </button>
            <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={t('catalog.next')} className={arrow}>
              <ChevronRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={track}
        onScroll={update}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            className={cn('w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]')}
          />
        ))}
      </div>
    </section>
  );
};
