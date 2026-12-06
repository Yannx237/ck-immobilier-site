import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GalleryViewer } from '../components/property/PropertyGallery';
import { SeoHead } from '../components/seo/SeoHead';
import { Container } from '../components/ui/Layout';
import { getProperty } from '../data/properties';

// Scènes générées avec Codex : l'équipe (portraits fictifs, à sa demande) placée sur de vraies photos de nos biens.
const PHOTOS = import.meta.glob<string>('../assets/gallery/*.webp', { eager: true, import: 'default' });
const photo = (name: string) => PHOTOS[`../assets/gallery/${name}.webp`];

/** Chaque scène : fichier, clé de légende, bien concerné. */
const SCENES = [
  { file: 'terrain-golf', key: 'golf', propertyId: '1' },
  { file: 'terrain-logpom', key: 'logpom', propertyId: '2' },
  { file: 'terrain-salon', key: 'salon', propertyId: '4' },
  { file: 'terrain-cuisine', key: 'cuisine', propertyId: '6' },
  { file: 'terrain-bangou', key: 'bangou', propertyId: '5' },
  { file: 'terrain-bamena', key: 'bamena', propertyId: '3' },
] as const;

/** Galerie : l'équipe réunie au bureau, puis sur le terrain dans les biens que nous proposons. */
export const Gallery = () => {
  const { t } = useTranslation();
  const [viewer, setViewer] = useState<number | null>(null);
  const group = photo('equipe-cour');
  const scenes = SCENES.map((scene) => ({ ...scene, src: photo(scene.file), property: getProperty(scene.propertyId) })).filter(
    (scene) => scene.src,
  );
  const images = [group, ...scenes.map((s) => s.src)].filter(Boolean) as string[];

  return (
    <>
      <SeoHead
        title={t('gallery.metaTitle')}
        description={t('gallery.intro')}
        path="/galerie"
        image={group || undefined}
      />

      <Container className="pt-10 pb-8 sm:pt-14">
        <h1 className="text-[34px] leading-[1.1] font-bold text-ink sm:text-5xl">{t('gallery.title')}</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">{t('gallery.intro')}</p>
      </Container>

      {/* L'équipe au complet, dans la cour du siège. */}
      {group && (
        <Container className="pb-12">
          <figure>
            <button type="button" onClick={() => setViewer(0)} aria-label={t('gallery.groupCaption')} className="group block w-full overflow-hidden rounded-2xl bg-mist">
              <img
                src={group}
                alt={t('gallery.groupCaption')}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-ck group-hover:scale-[1.02] sm:aspect-[21/9]"
              />
            </button>
            <figcaption className="mt-3 text-[15px] text-muted">{t('gallery.groupCaption')}</figcaption>
          </figure>
        </Container>
      )}

      {/* Sur le terrain, dans nos biens. */}
      <Container className="pb-16 lg:pb-20">
        <h2 className="text-[22px] font-semibold text-ink">{t('gallery.fieldTitle')}</h2>
        <p className="mt-1 mb-6 text-[15px] text-muted">{t('gallery.fieldText')}</p>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {scenes.map((scene, i) => (
            <li key={scene.file} className="group">
              <button
                type="button"
                onClick={() => setViewer(group ? i + 1 : i)}
                aria-label={t(`gallery.scenes.${scene.key}`)}
                className="block aspect-[4/5] w-full overflow-hidden rounded-xl bg-mist"
              >
                <img
                  src={scene.src}
                  alt={t(`gallery.scenes.${scene.key}`)}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 ease-ck group-hover:scale-[1.03]"
                />
              </button>
              <p className="mt-3 text-[15px] font-semibold text-ink">{t(`gallery.scenes.${scene.key}`)}</p>
              {scene.property && (
                <Link to={`/property/${scene.property.id}`} className="mt-0.5 block text-[15px] text-muted hover:text-cobalt hover:underline hover:underline-offset-4">
                  {scene.property.title}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Container>

      {viewer !== null && (
        <GalleryViewer title={t('gallery.title')} images={images} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} />
      )}
    </>
  );
};
