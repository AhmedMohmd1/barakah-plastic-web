import React, { useId, useState } from 'react';
import { bagsPerKilo, bagWeight } from '@/utils/bagWeight';

const FIELDS = [
  { key: 'width', label: 'العرض (سم)', min: 5, max: 150 },
  { key: 'height', label: 'الطول (سم)', min: 5, max: 200 },
  { key: 'microns', label: 'سماكة الوجه الواحد (ميكرون)', min: 10, max: 300 },
] as const;

type Key = (typeof FIELDS)[number]['key'];

/** Estimates bags per kilo for a flat bag. Starts filled in, so the prerendered page shows a result. */
const BagsPerKiloCalculator = () => {
  const id = useId();
  const [values, setValues] = useState<Record<Key, string>>({ width: '30', height: '40', microns: '50' });

  const [width, height, microns] = FIELDS.map((f) => {
    const n = Number(values[f.key]);
    return values[f.key].trim() !== '' && n >= f.min && n <= f.max ? n : null;
  });
  const ready = width !== null && height !== null && microns !== null;

  return (
    <div className="rounded-2xl bg-muted p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-3 sm:items-end">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`} className="mb-2 block text-sm font-bold text-foreground">
              {f.label}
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

      <div className="mt-6 border-t border-primary/15 pt-6" aria-live="polite">
        {ready ? (
          <>
            <p className="text-foreground">
              <span className="font-cairo text-4xl font-extrabold md:text-5xl">{bagsPerKilo(width, height, microns)}</span>{' '}
              <span className="font-cairo text-lg font-bold">شنطة تقريبًا في الكيلو</span>
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              وزن الشنطة نحو {bagWeight(width, height, microns).toFixed(1)} جرام، بدون دخلة جانبية أو يد مركّبة.
            </p>
          </>
        ) : (
          <p className="leading-relaxed text-muted-foreground">اكتب المقاس بالسنتيمتر والسماكة بالميكرون ليظهر العدد.</p>
        )}
      </div>
    </div>
  );
};

export default BagsPerKiloCalculator;
