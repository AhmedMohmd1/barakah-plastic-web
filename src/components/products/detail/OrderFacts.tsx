import React from 'react';
import { useLocale } from '@/i18n/useLocale';

interface OrderFactsProps {
  /** Owner-confirmed minimum order for this product; falls back to "ask us". */
  minOrder?: string;
}

/**
 * What a buyer asks before ordering, answered on every product page.
 * Values come from the owner's FAQ answers (orderTerms, edited in Order Hub); never add numbers here.
 */
const OrderFacts: React.FC<OrderFactsProps> = ({ minOrder }) => {
  const { t, company } = useLocale();
  const { orderTerms } = company;
  const rows = [
    { label: t('product.facts.minimum'), value: minOrder ?? orderTerms.minOrderFallback },
    { label: t('product.facts.leadTime'), value: orderTerms.leadTime },
    { label: t('product.facts.payment'), value: orderTerms.payment },
    { label: t('product.facts.delivery'), value: orderTerms.delivery },
    { label: t('product.facts.design'), value: orderTerms.design },
  ];

  return (
    <section aria-labelledby="order-facts-heading" className="rounded-2xl bg-muted p-5 sm:p-6">
      <h2 id="order-facts-heading" className="tri-mark mb-2 font-cairo text-lg font-bold text-foreground">
        {t('product.facts.title')}
      </h2>
      <dl>
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-primary/10 py-3 last:border-b-0 last:pb-0 sm:grid-cols-[8rem_1fr]"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="font-bold leading-relaxed text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default OrderFacts;
