import React from 'react';
import { useLocale } from '@/i18n/useLocale';

interface Specification {
  name: string;
  value: string;
}

interface ProductSpecificationsProps {
  specs: Specification[];
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({ specs }) => {
  const { t } = useLocale();
  return (
  <div>
    <h2 className="tri-mark mb-2 font-cairo text-lg font-bold text-foreground">{t('product.specs')}</h2>
    <dl className="border-t border-primary/15">
      {specs.map((spec) => (
        <div key={spec.name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-primary/15 py-4 sm:grid-cols-[8rem_1fr]">
          {/* The value is what buyers read for; the label stays quiet. */}
          <dt className="text-muted-foreground">{spec.name}</dt>
          <dd className="font-bold leading-relaxed text-foreground">{spec.value}</dd>
        </div>
      ))}
    </dl>
  </div>
  );
};

export default ProductSpecifications;
