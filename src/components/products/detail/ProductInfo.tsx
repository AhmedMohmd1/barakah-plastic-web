import React from 'react';
import { useLocale } from '@/i18n/useLocale';

interface ProductInfoProps {
  title: string;
  description: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ title, description }) => {
  const { t } = useLocale();
  return (
  <div>
    <span className="eyebrow">{t('product.eyebrow')}</span>
    <h1 className="heading-2 text-foreground">{title}</h1>
    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
  </div>
  );
};

export default ProductInfo;
