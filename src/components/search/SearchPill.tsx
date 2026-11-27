import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { CITIES, LISTING_TYPES, properties, type City, type ListingType } from '../../data/properties';
import { BUDGET_STEPS } from '../../lib/catalog';
import { cn } from '../../lib/cn';
import { formatAmount } from '../../lib/format';
import { PillSelect, type PillOption } from './PillSelect';

type Field = 'city' | 'type' | 'budget';

/** Barre de recherche en pilule, à la manière d'Airbnb : Où · Projet · Budget, puis bouton rond. */
export const SearchPill = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [city, setCity] = useState<City | ''>('');
  const [type, setType] = useState<ListingType | ''>('');
  const [max, setMax] = useState('');
  const [open, setOpen] = useState<Field | null>(null);

  const toggle = (field: Field) => (next: boolean) => setOpen(next ? field : null);

  const cityOptions: PillOption[] = [
    { value: '', label: t('searchPill.anywhere'), hint: t('home.zoneCount', { count: properties.length }) },
    ...CITIES.map((c) => ({
      value: c,
      label: c === 'Ouest' ? t('home.zoneWest') : c,
      hint: t('home.zoneCount', { count: properties.filter((p) => p.city === c).length }),
    })),
  ];
  const typeOptions: PillOption[] = [
    { value: '', label: t('searchPill.anyType') },
    ...LISTING_TYPES.map((value) => ({ value, label: t(`search.${value}`) })),
  ];
  // Sans projet choisi, le budget propose les montants des trois projets ; en choisir un fixe aussi le projet.
  const budgetOptions: PillOption[] = [
    { value: '', label: t('searchPill.anyBudget') },
    ...(type ? [type] : LISTING_TYPES).flatMap((listing) =>
      BUDGET_STEPS[listing].map((step) => ({
        value: type ? String(step) : `${listing}:${step}`,
        label: `≤ ${formatAmount(step)} FCFA`,
        hint: [t(`search.${listing}`), t(`priceUnit.${listing}`)].filter(Boolean).join(' · '),
      })),
    ),
  ];
  const chooseBudget = (value: string) => {
    const [listing, step] = value.includes(':') ? value.split(':') : [type, value];
    if (listing) setType(listing as ListingType);
    setMax(step);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOpen(null);
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (type) params.set('type', type);
    if (max) params.set('max', max);
    navigate(params.size ? `/catalogue?${params}` : '/catalogue');
  };

  const divider = <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-line sm:block" />;

  return (
    <form
      onSubmit={submit}
      role="search"
      className={cn(
        'relative flex w-full max-w-[850px] flex-col gap-1 rounded-3xl border border-line p-2 text-left shadow-pill transition-colors duration-200 sm:flex-row sm:items-center sm:rounded-full',
        open ? 'bg-mist' : 'bg-white',
        className,
      )}
    >
      <PillSelect
        label={t('searchPill.where')}
        value={city}
        options={cityOptions}
        onChange={(v) => setCity(v as City | '')}
        open={open === 'city'}
        onOpenChange={toggle('city')}
      />
      {divider}
      <PillSelect
        label={t('searchPill.what')}
        value={type}
        options={typeOptions}
        onChange={(v) => {
          setType(v as ListingType | '');
          setMax('');
        }}
        open={open === 'type'}
        onOpenChange={toggle('type')}
      />
      {divider}
      <PillSelect
        label={t('searchPill.budget')}
        value={max}
        options={budgetOptions}
        onChange={chooseBudget}
        open={open === 'budget'}
        onOpenChange={toggle('budget')}
        className="sm:pr-2"
      />
      <button
        type="submit"
        className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-cobalt px-4 text-[15px] font-semibold text-white transition-colors duration-200 ease-ck hover:bg-cobalt-dark sm:w-12 sm:px-0"
      >
        <Search aria-hidden="true" className="size-4" strokeWidth={3} />
        <span className="sm:sr-only">{t('searchPill.submit')}</span>
      </button>
    </form>
  );
};
