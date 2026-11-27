import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { cn } from '../../lib/cn';

interface PropertyGalleryProps {
  title: string;
  images: string[];
}

export const GalleryViewer = ({
  title,
  images,
  index,
  onChange,
  onClose,
}: PropertyGalleryProps & { index: number; onChange: (i: number) => void; onClose: () => void }) => {
  const { t } = useTranslation();
  const go = useCallback(
    (step: number) => onChange((index + step + images.length) % images.length),
    [index, images.length, onChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [go, onClose]);

  const navButton = 'flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20';

  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-50 flex flex-col bg-ink/95">
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="text-sm tabular-nums">{t('specs.photoCount', { index: index + 1, count: images.length })}</span>
        <button type="button" onClick={onClose} aria-label={t('property.closeGallery')} className={navButton}>
          <X className="size-5" strokeWidth={1.75} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
        <img
          src={images[index]}
          alt={t('property.photoAlt', { title, index: index + 1 })}
          className="max-h-full max-w-full rounded-lg object-contain"
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={t('property.previousPhoto')} className={cn(navButton, 'absolute left-4')}>
              <ChevronLeft className="size-5" strokeWidth={1.75} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t('property.nextPhoto')} className={cn(navButton, 'absolute right-4')}>
              <ChevronRight className="size-5" strokeWidth={1.75} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

/** Mosaïque de la fiche bien, à la manière d'Airbnb : une grande photo et quatre vignettes, visionneuse plein écran. */
export const PropertyGallery = ({ title, images }: PropertyGalleryProps) => {
  const { t } = useTranslation();
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const thumbs = images.slice(1, 5);

  const photo = (src: string, index: number, className?: string) => (
    <button key={src} type="button" onClick={() => setViewerIndex(index)} className={cn('group relative min-h-0 overflow-hidden bg-mist', className)}>
      <img
        src={src}
        alt={t('property.photoAlt', { title, index: index + 1 })}
        className="size-full object-cover transition-[filter] duration-200 group-hover:brightness-90"
        loading={index === 0 ? 'eager' : 'lazy'}
      />
    </button>
  );

  return (
    <>
      {/* Mobile : carrousel plein cadre qu'on fait glisser. */}
      <div className="relative -mx-4 sm:-mx-6 md:hidden">
        <div
          className="scrollbar-none flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => setMobileIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {images.map((src, i) => photo(src, i, 'w-full shrink-0 snap-center'))}
        </div>
        <span className="absolute right-4 bottom-4 rounded-md bg-ink/75 px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
          {t('specs.photoCount', { index: mobileIndex + 1, count: images.length })}
        </span>
      </div>

      {/* Desktop : grille 2fr 1fr 1fr, coins extérieurs arrondis. */}
      <div
        className={cn(
          'relative hidden h-[460px] gap-2 overflow-hidden rounded-xl md:grid',
          thumbs.length >= 4 ? 'grid-cols-[2fr_1fr_1fr] grid-rows-2' : thumbs.length > 0 ? 'grid-cols-[2fr_1fr] grid-rows-2' : 'grid-cols-1',
        )}
      >
        {photo(images[0], 0, 'row-span-2')}
        {thumbs.map((src, i) => photo(src, i + 1, thumbs.length === 1 ? 'row-span-2' : ''))}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setViewerIndex(0)}
            className="absolute right-4 bottom-4 flex items-center gap-2 rounded-lg border border-ink bg-white px-3.5 py-1.5 text-sm font-semibold text-ink shadow-sm hover:bg-mist"
          >
            <Images aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {t('property.showAllPhotos')}
          </button>
        )}
      </div>

      {viewerIndex !== null && (
        <GalleryViewer
          title={title}
          images={images}
          index={viewerIndex}
          onChange={setViewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  );
};
