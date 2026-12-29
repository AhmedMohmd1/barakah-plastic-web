import type { ProductImage, ProductSlug } from '@/constants/products';
import type { ProductText } from '@/types/product';

/** The catalog in English. It says what src/content/ar/products.ts says: change them together. */
export const products: Record<ProductSlug, ProductText> = {
  'printed-plastic-bags': {
    name: 'Printed plastic bags',
    seoTitle: 'Custom Printed Plastic Bags Wholesale | El Baraka Plast',
    seoDescription:
      'Plastic bags printed with your shop name and logo, in virgin or blended material, on one or both sides. From 50 kg, ready in 7 to 10 days, made in Egypt.',
    minOrder: '50 kg',
    description:
      'Strong plastic bags with your logo on one or both sides. Every customer who leaves your shop carries your name.',
    specifications: [
      { name: 'Material', value: 'High-quality plastic: virgin or blended material, as you prefer' },
      { name: 'Sizes', value: 'Many sizes, made to order' },
      { name: 'Thickness', value: 'Made to suit your brand. Different thicknesses are available on request' },
      { name: 'Printing', value: 'High-precision digital or flexo printing (one or both sides)' },
      { name: 'Suggested use', value: 'Shops and brands that want their own logo on their bags' },
    ],
  },
  'soft-bags': {
    name: 'Soft bags for clothing stores',
    seoTitle: 'Soft Plastic Bags for Clothing Stores | El Baraka Plast',
    seoDescription:
      'Smooth soft bags for clothing and shoe shops, printed with your logo, in small, medium and large. From 50 kg, delivered to every governorate in Egypt.',
    minOrder: '50 kg',
    description:
      'Smooth bags with an elegant look for clothing stores. They give customers a better first impression of your shop.',
    specifications: [
      { name: 'Material', value: 'Low-density plastic (LDPE)' },
      { name: 'Sizes', value: 'Small, medium, large' },
      { name: 'Printing', value: 'Your logo in one or more colours, on one or both sides' },
      { name: 'Suggested use', value: 'Clothing and fashion stores' },
    ],
  },
  'cloth-bags': {
    name: 'Non-woven fabric bags',
    seoTitle: 'Printed Non-Woven Bags Wholesale | El Baraka Plast',
    seoDescription:
      'Non-woven bags with a die-cut handle and your logo. Washable, carry 10 to 15 kg, 16×23 to 50×60 cm. From 100 pieces, delivered across Egypt.',
    minOrder: '100 pieces',
    description:
      'Non-woven fabric bags with a die-cut handle, washable and reusable. Customers keep them, so your logo stays in front of them for a long time.',
    specifications: [
      { name: 'Material', value: 'Non-woven fabric' },
      { name: 'Handle', value: 'Die-cut handle' },
      { name: 'Sizes', value: '15 sizes, from 16×23 to 50×60 cm' },
      { name: 'Load capacity', value: '10 to 15 kg' },
      {
        name: 'Printing',
        value: 'Your logo in one or more colours, on one or both sides. The list prices are for one colour on one side',
      },
      { name: 'Reuse', value: 'Washable and reusable' },
      { name: 'Suggested use', value: 'Daily shopping and carrying purchases' },
    ],
  },
  'cellophane-bags': {
    name: 'Cellophane bags with adhesive tape',
    seoTitle: 'Self-Adhesive Cellophane Bags Wholesale | El Baraka Plast',
    seoDescription:
      'Clear cellophane bags with adhesive tape for clothes, gifts and small products, printed with your logo. From 100 kg, ready in 7 to 10 days, made in Egypt.',
    minOrder: '100 kg',
    description:
      'Clear cellophane bags with adhesive tape that show your product and seal it firmly. Good for packing clothes, shirts, gifts and small products.',
    specifications: [
      { name: 'Material', value: 'High-clarity transparent cellophane' },
      { name: 'Printing', value: 'Your logo in one or more colours, on one or both sides' },
      { name: 'Closure', value: 'Strong adhesive tape' },
      { name: 'Suggested use', value: 'Packing clothes, shirts, gifts and small products' },
    ],
  },
  'ziplock-bags': {
    name: 'Ziplock bags',
    seoTitle: 'Printed Ziplock Bags Wholesale | El Baraka Plast',
    seoDescription:
      'Ziplock bags that open and close many times, for food, clothes and other products. Small, medium and large, printed with your logo. Order from 100 pieces.',
    minOrder: '100 pieces',
    description:
      'Resealable bags with a zip that opens and closes many times. They keep food, clothes and other products tidy, and come in different sizes.',
    specifications: [
      { name: 'Sizes', value: 'Small, medium, large' },
      { name: 'Printing', value: 'Your logo in one or more colours, on one or both sides' },
      { name: 'Closure', value: 'A zip that opens and closes many times' },
      { name: 'Suggested use', value: 'Storing food, clothes and other products at home or in the shop' },
    ],
  },
};

/** What each gallery photo shows. Describe the bag, not the client. */
export const imageAlts: Record<ProductImage, string> = {
  '/images/01_شنط_مطبوعة_بشعارك_1x1.webp': 'White plastic bag with a die-cut handle, printed with a pharmacy logo in green',
  '/images/plasticbag2.webp': 'White plastic bag with a die-cut handle, printed with a shop logo in purple',
  '/images/صيدليات_الصيرفي_النسخة_النهائية.webp': 'White plastic bag printed with a pharmacy logo in green and blue',
  '/images/softbagsCover.webp': 'Yellow soft bag with a black handle, printed with a shop logo',
  '/images/softbag2.webp': 'Clear soft bag with a black handle, printed with a shoe shop logo in black',
  '/images/ROJADA_النسخة_النهائية.webp': 'White soft bag with a loop handle, printed with a clothing store logo',
  '/images/canvas.webp': 'White non-woven fabric bag with a die-cut handle, printed with a company logo',
  '/images/canvas2.webp': 'Front of a white non-woven fabric bag, printed with a company logo and contact details',
  '/images/cloth-bags-price-list-2026-12.webp':
    'Arabic price list for non-woven fabric bags with a die-cut handle, printed in one colour on one side: from EGP 7.85 per piece for 16×23 cm to EGP 16.50 per piece for 50×60 cm',
  '/images/solfan1.webp': 'Clear cellophane bags with adhesive tape, one of them holding a shirt',
  '/images/solfan2.webp': 'Stack of clear cellophane bags beside a shirt packed in one of them',
  '/images/ziplock-bag-2.webp': 'White ziplock bag',
  '/images/ziplockBag.webp': 'Folded clothes inside clear ziplock bags',
  '/images/ziplockBag1.webp': 'Clear ziplock bags',
};
