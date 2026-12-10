
import React from 'react';

interface ProductInfoProps {
  title: string;
  description: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ title, description }) => {
  return (
    <>
      <div>
        <h1 className="font-cairo text-3xl font-bold mb-4 text-foreground">{title}</h1>
      </div>

      <div className="p-6 rounded-xl bg-muted/50">
        <h2 className="text-lg font-semibold mb-2">وصف المنتج</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </>
  );
};

export default ProductInfo;
