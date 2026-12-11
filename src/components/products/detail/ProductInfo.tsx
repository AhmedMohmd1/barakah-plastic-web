import React from 'react';

interface ProductInfoProps {
  title: string;
  description: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ title, description }) => (
  <div>
    <span className="eyebrow">من منتجات البركة بلاست</span>
    <h1 className="heading-2 text-foreground">{title}</h1>
    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
  </div>
);

export default ProductInfo;
