import { PRODUCT_OTHER_OPTION } from '@/constants/products';
import { useLocale } from '@/i18n/useLocale';

/**
 * The product choices of both lead forms. order-hub always receives `value` (the Arabic name,
 * so the team sees one name per product); the visitor reads `label`.
 */
export const useProductNames = () => {
  const { t, products } = useLocale();
  const options = [
    ...products.map((p) => ({ value: p.leadName, label: p.name })),
    { value: PRODUCT_OTHER_OPTION, label: t('form.productOther') },
  ];
  const displayName = (leadName: string) => options.find((o) => o.value === leadName)?.label ?? leadName;
  return { options, displayName };
};
