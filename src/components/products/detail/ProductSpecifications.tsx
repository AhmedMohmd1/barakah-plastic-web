import React from 'react';

interface Specification {
  name: string;
  value: string;
}

interface ProductSpecificationsProps {
  specs: Specification[];
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({ specs }) => (
  <div>
    <h2 className="tri-mark mb-2 font-cairo text-lg font-bold text-foreground">المواصفات</h2>
    <dl className="border-t border-primary/15">
      {specs.map((spec) => (
        <div key={spec.name} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-primary/15 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-bold text-foreground">{spec.name}</dt>
          <dd className="leading-relaxed text-muted-foreground">{spec.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default ProductSpecifications;
