import { useTranslation } from 'react-i18next';

// Portraits générés avec Codex, à la demande de l'équipe qui ne souhaite pas montrer son visage.
const PORTRAITS = import.meta.glob<string>('../../assets/team/equipe-*.webp', { eager: true, import: 'default' });

/** Rôles affichés, dans l'ordre des portraits (clés agency.team.roles.*). */
const MEMBERS = ['sales', 'rentals', 'viewings', 'guesthouses', 'landFiles', 'clients'] as const;

/** Galerie de l'équipe : un portrait et un rôle par personne, sans nom. */
export const TeamGallery = () => {
  const { t } = useTranslation();

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
      {MEMBERS.map((role, i) => {
        const src = PORTRAITS[`../../assets/team/equipe-${i + 1}.webp`];
        return (
          <li key={role}>
            {src && (
              <img
                src={src}
                alt={t('agency.team.portraitAlt', { role: t(`agency.team.roles.${role}`) })}
                loading="lazy"
                width={480}
                height={480}
                className="aspect-square w-full rounded-2xl bg-cobalt-tint object-cover"
              />
            )}
            <p className="mt-3 text-[15px] leading-snug font-semibold text-ink">{t(`agency.team.roles.${role}`)}</p>
          </li>
        );
      })}
    </ul>
  );
};
