import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/cn';

/** Bascule FR / EN, utilisée dans le menu mobile et le pied de page. */
export const LanguageSwitch = ({ className }: { className?: string }) => {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;
  return (
    <div role="group" aria-label={t('nav.language')} className={cn('flex items-center text-sm', className)}>
      {(['fr', 'en'] as const).map((lng, i) => (
        <span key={lng} className="flex items-center">
          {i > 0 && <span className="px-1 text-line">/</span>}
          <button
            type="button"
            onClick={() => i18n.changeLanguage(lng)}
            aria-pressed={current === lng}
            className={cn('px-1 py-1 uppercase', current === lng ? 'font-semibold text-ink' : 'text-muted hover:text-ink')}
          >
            {lng}
          </button>
        </span>
      ))}
    </div>
  );
};
