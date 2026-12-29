import React from 'react';
import { useLocale } from '@/i18n/useLocale';

interface Props {
  /** What is typed in the calculator, in cm; null while a field is empty or out of range. */
  width: number | null;
  height: number | null;
  gusset: number | null;
}

/**
 * An open plastic bag seen from its side, so the folded side gusset shows, with the three
 * measurements the calculator asks for. The drawing is fixed; only the numbers follow the fields.
 * Not mirrored between languages: the labels are centred, so they read either way.
 */
const GussetBagDiagram = ({ width, height, gusset }: Props) => {
  const { t } = useLocale();

  const label = (x: number, y: number, name: string, value: number | null) => (
    <text x={x} y={y} textAnchor="middle" fontSize="16" className="fill-primary">
      <tspan x={x}>{name}</tspan>
      {value !== null && (
        <tspan x={x} dy="20" fontWeight="700">
          {t('calculator.cm', { value })}
        </tspan>
      )}
    </text>
  );

  return (
    <figure className="order-first md:order-none">
      <svg viewBox="0 0 320 316" role="img" aria-label={t('calculator.diagramAlt')} className="mx-auto block h-auto w-full max-w-[16rem]">
        <g strokeLinejoin="round" strokeWidth="2" className="stroke-primary">
          {/* The opening, the front, then the two halves of the gusset on each side of its fold. */}
          <path d="M185 80L207 54L295 46L185 16L163 42L75 50Z" className="fill-primary/25" />
          <path d="M75 50L185 80V260L75 230Z" className="fill-background" />
          <path d="M185 80L207 54V234L185 260Z" className="fill-secondary/60" />
          <path d="M207 54L295 46V226L207 234Z" className="fill-secondary/20" />
          <path d="M112 78L148 88A7 7 0 0 1 148 102L112 92A7 7 0 0 1 112 78Z" className="fill-muted" />
        </g>
        {/* Measurement lines */}
        <g fill="none" strokeWidth="1.5" className="stroke-secondary">
          <path d="M60 50V230M54 50H66M54 230H66" />
          <path d="M75 246L185 276M76.6 240.2L73.4 251.8M186.6 270.2L183.4 281.8" />
          <path d="M207 250L295 242M206.5 244L207.5 256M294.5 236L295.5 248" />
        </g>
        {label(27, 138, t('calculator.names.height'), height)}
        {label(114, 288, t('calculator.names.width'), width)}
        {label(255, 272, t('calculator.names.gusset'), gusset)}
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('calculator.diagramNote')}</figcaption>
    </figure>
  );
};

export default GussetBagDiagram;
