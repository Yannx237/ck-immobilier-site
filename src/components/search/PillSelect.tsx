import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface PillOption {
  value: string;
  label: string;
  /** Petite ligne grise sous le libellé (ex. « 2 biens »). */
  hint?: string;
}

interface PillSelectProps {
  label: string;
  value: string;
  options: PillOption[];
  onChange: (value: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Segment de la barre de recherche : libellé + valeur, qui ouvre un panneau d'options sous la pilule.
 * Clavier : Entrée/Espace/↓ ouvre, ↑↓ parcourt, Entrée choisit, Échap ferme.
 */
export const PillSelect = ({ label, value, options, onChange, open, onOpenChange, disabled, className }: PillSelectProps) => {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const [active, setActive] = useState(selectedIndex);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) onOpenChange(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open, onOpenChange]);

  /** Ouvre le panneau en surlignant l'option déjà choisie. */
  const toggle = () => {
    if (!open) setActive(selectedIndex);
    onOpenChange(!open);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    onOpenChange(false);
    button.current?.focus();
  };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      if (e.key === 'Escape') e.preventDefault();
      onOpenChange(false);
      if (e.key === 'Escape') button.current?.focus();
    }
  };

  return (
    <div ref={root} className={cn('relative min-w-0 flex-1', className)}>
      <button
        ref={button}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            toggle();
          }
        }}
        className={cn(
          'flex w-full flex-col justify-center rounded-full px-6 py-3 text-left transition-colors duration-200',
          open ? 'bg-white shadow-soft' : 'hover:bg-mist',
          'disabled:cursor-not-allowed disabled:hover:bg-transparent',
        )}
      >
        <span className="text-xs font-semibold text-ink">{label}</span>
        <span className={cn('truncate text-sm', value ? 'text-ink' : 'text-muted')}>{current?.label}</span>
      </button>

      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKey}
          className="absolute top-full left-0 z-30 mt-3 max-h-[min(60vh,440px)] w-full min-w-[260px] overflow-y-auto rounded-3xl border border-line bg-white p-2 shadow-[0_12px_32px_rgb(0_0_0/0.14)] outline-none sm:w-[300px]"
        >
          {options.map((option, i) => {
            const selected = option.value === value;
            return (
              <li
                key={option.value || 'any'}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors duration-150',
                  i === active && 'bg-mist',
                )}
              >
                <span className="min-w-0">
                  <span className={cn('block truncate text-[15px] text-ink', selected && 'font-semibold')}>{option.label}</span>
                  {option.hint && <span className="block text-[13px] text-muted">{option.hint}</span>}
                </span>
                {selected && <Check aria-hidden="true" className="size-4 shrink-0 text-cobalt" strokeWidth={2.5} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
