import React, { useId, useState } from 'react';
import { useLocale } from '@/i18n/useLocale';
import { bagsPerKilo, bagWeight } from '@/utils/bagWeight';
import GussetBagDiagram from './GussetBagDiagram';

const FIELDS = [
  { key: 'width', min: 5, max: 150 },
  { key: 'height', min: 5, max: 200 },
  { key: 'gusset', min: 0, max: 50 },
  { key: 'microns', min: 10, max: 300 },
] as const;

type Key = (typeof FIELDS)[number]['key'];

/** Estimates bags per kilo for a plastic bag with side gussets (0 for none). Starts filled in, so the prerendered page shows a result. */
const BagsPerKiloCalculator = () => {
  const { t } = useLocale();
  const id = useId();
  const [values, setValues] = useState<Record<Key, string>>({ width: '30', height: '40', gusset: '5', microns: '50' });

  const [width, height, gusset, microns] = FIELDS.map((f) => {
    const n = Number(values[f.key]);
    return values[f.key].trim() !== '' && n >= f.min && n <= f.max ? n : null;
  });
  // The two folds meet in the middle of the bag, so neither can be deeper than half its width.
  const tooDeep = width !== null && gusset !== null && gusset > width / 2;
  const ready = width !== null && height !== null && gusset !== null && microns !== null && !tooDeep;
  const count = ready ? bagsPerKilo(width, height, microns, gusset) : 0;

  return (
    <div className="rounded-2xl bg-muted p-6 md:p-8">
      <p className="mb-6 leading-relaxed text-foreground">
        <strong className="font-bold">{t('calculator.plasticOnly')}</strong> {t('calculator.plasticOnlyNote')}
      </p>
      <div className="grid gap-8 md:grid-cols-[1fr_15rem] md:items-center">
        <div className="grid grid-cols-2 items-end gap-x-4 gap-y-5">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className="mb-2 block text-sm font-bold text-foreground">
                {t(`calculator.${f.key}`)}
              </label>
              <input
                id={`${id}-${f.key}`}
                type="number"
                inputMode="decimal"
                min={f.min}
                max={f.max}
                value={values[f.key]}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                className="modern-input h-11 w-full px-3"
              />
            </div>
          ))}
        </div>
        <GussetBagDiagram width={width} height={height} gusset={gusset} />
      </div>

      <div className="mt-6 border-t border-primary/15 pt-6" aria-live="polite">
        {ready ? (
          <>
            <p className="text-foreground">
              <span className="font-cairo text-4xl font-extrabold md:text-5xl">{count}</span>{' '}
              <span className="font-cairo text-lg font-bold">{t('calculator.result', { count })}</span>
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {t('calculator.weight', { grams: bagWeight(width, height, microns, gusset).toFixed(1) })}
            </p>
          </>
        ) : (
          <p className="leading-relaxed text-muted-foreground">{t(tooDeep ? 'calculator.tooDeep' : 'calculator.hint')}</p>
        )}
      </div>
    </div>
  );
};

export default BagsPerKiloCalculator;
