import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BedDouble, Building, Building2, Home, House, MoonStar, type LucideIcon } from 'lucide-react';
import { cn } from '../../lib/cn';

// Icônes 3D générées pour CK (src/assets/icons/cat-<id>.webp) ; une icône au trait sert de repli.
const ICONS = import.meta.glob<string>('../../assets/icons/cat-*.webp', { eager: true, import: 'default' });

interface Category {
  id: string;
  params: Record<string, string>;
  fallback: LucideIcon;
}

/** Types de biens. La ville et l'achat se choisissent dans la barre de recherche, pas ici. */
const CATEGORIES: Category[] = [
  { id: 'tout', params: {}, fallback: Home },
  { id: 'appartement', params: { category: 'Appartement' }, fallback: Building },
  { id: 'immeuble', params: { category: 'Immeuble' }, fallback: Building2 },
  { id: 'duplex', params: { category: 'Duplex' }, fallback: House },
  { id: 'auberge', params: { category: 'Auberge' }, fallback: BedDouble },
  { id: 'nuit', params: { type: 'NIGHT' }, fallback: MoonStar },
];

const toSearch = (params: Record<string, string>) => {
  const s = new URLSearchParams(params).toString();
  return s ? `/catalogue?${s}` : '/catalogue';
};

const isActive = (cat: Category, search: URLSearchParams, onCatalog: boolean) => {
  if (!onCatalog) return false;
  const keys = ['type', 'city', 'category'];
  if (cat.id === 'tout') return keys.every((k) => !search.get(k));
  return Object.entries(cat.params).every(([k, v]) => search.get(k) === v) && keys.filter((k) => search.get(k)).length === Object.keys(cat.params).length;
};

export const CategoryBar = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search);

  return (
    <nav aria-label={t('categories.label')} className={cn('relative', className)}>
      <div className="scrollbar-none flex gap-8 overflow-x-auto sm:gap-10">
        {CATEGORIES.map((cat) => {
          const active = isActive(cat, params, pathname === '/catalogue');
          const icon = ICONS[`../../assets/icons/cat-${cat.id}.webp`];
          const Fallback = cat.fallback;
          return (
            <Link
              key={cat.id}
              to={toSearch(cat.params)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group flex shrink-0 flex-col items-center gap-1.5 border-b-2 pt-1 pb-2.5 text-xs font-semibold transition-colors duration-200',
                active ? 'border-ink text-ink' : 'border-transparent text-muted hover:border-line hover:text-ink',
              )}
            >
              {icon ? (
                <img src={icon} alt="" width={36} height={36} className={cn('size-9 object-contain transition-[filter,opacity]', active ? '' : 'opacity-80 group-hover:opacity-100')} />
              ) : (
                <Fallback aria-hidden="true" className="size-6" strokeWidth={1.6} />
              )}
              <span className="whitespace-nowrap">{t(`categories.${cat.id}`)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
