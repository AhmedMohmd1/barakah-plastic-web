/**
 * The long section under the specs on each product page, in English. It says what
 * src/content/ar/productCopy.ts says: change them together. Never add a price, size or claim
 * the owner hasn't confirmed.
 */
import { minimumsIn } from '@/content/minimums';
import type { WrittenProductSlug } from '@/constants/products';
import type { Content } from '@/content/types';
import { bagsPerKilo } from '@/utils/bagWeight';
import { cheapestClothBag, clothPriceMonth, clothPriceTable, dearestClothBag } from './tables';

const { min } = minimumsIn('en');

export const productCopy: Record<WrittenProductSlug, Content> = {
  'printed-plastic-bags': {
    sections: [
      {
        title: 'Plastic bags with your shop name, straight from the factory',
        paragraphs: [
          'We make the bag and print it in the same place, so you don’t need one supplier for the bags and a print shop for the logo. Send us your shop name or logo, and we turn it into a design that is ready to print on one or both sides.',
          'Printed plastic bags suit pharmacies and shops that sell every day and offer home delivery. A bag goes out with every sale and takes your name and number somewhere new.',
        ],
      },
      {
        title: 'Virgin or blended material?',
        points: [
          { title: 'Virgin', text: 'Plastic that has not been used before. The colour is cleaner and the print is clearer, but it costs more.' },
          { title: 'Blended', text: 'Contains some recycled plastic. It costs less, the colour is not as clean, and it suits quick everyday use.' },
        ],
      },
      {
        title: 'Size, thickness and number of bags per kg',
        paragraphs: [
          `You don’t have to fit a stock size: we make the size and thickness to match what you sell. Plastic bags are sold by the kg, so a smaller size and a thinner bag give you more bags. For example, at 30×40 cm and 50 microns, with no side gussets, you get about ${bagsPerKilo(30, 40, 50)} bags per kg.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you print only the shop name, without a logo?',
        answer: 'Yes. Send us the name, phone number and address, and we prepare a simple, clear design for you to approve before printing.',
      },
      {
        question: 'What is the difference between digital and flexo printing?',
        answer: 'Flexo prints with plates made for your design. Digital prints straight from the file. We recommend the better one for your quantity and number of colours when we send your quote.',
      },
      {
        question: 'What is the price per kg?',
        answer: 'It depends on the material, thickness, size, number of colours and quantity. Send us the specifications and we will reply with a price that includes printing.',
      },
    ],
    related: ['/uses/pharmacy-bags', '/guides/bags-per-kilo', '/guides/printed-bags-prices'],
  },

  'soft-bags': {
    sections: [
      {
        title: 'Why do clothing stores choose soft bags?',
        paragraphs: [
          'Soft bags are made of low-density plastic (LDPE), so they feel smooth and take the shape of what is inside. They look more elegant than a standard plastic bag, and they suit clothing shops, shoe shops and boutiques that care how the bag looks in the customer’s hand.',
        ],
      },
      {
        title: 'Handle and colour',
        points: [
          { title: 'Attached handle', text: 'A handle added to the bag in a different colour, such as a black handle on a yellow or clear bag.' },
          { title: 'Built-in handle', text: 'Made of the same material as the bag, for a simple look in one colour.' },
          { title: 'Bag colour', text: 'White, clear or coloured. Tell us your logo colours and we will suggest a bag colour that makes them stand out.' },
        ],
      },
      {
        title: 'Choose the size from the items you sell',
        paragraphs: [
          'Small bags are for accessories and light items, medium for shirts and blouses, and large for jackets and shoe boxes. Measure the item folded and add a few centimetres on each side, or send us a photo of it and we will suggest a size.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum order for printed soft bags?',
        answer: `${min('soft-bags')}. We make you a free sample before we produce the order.`,
      },
      {
        question: 'Can you print on a clear bag?',
        answer: 'Yes. Dark colours such as black show up best on clear bags.',
      },
      {
        question: 'When should I order bags for the Eid season?',
        answer: 'Most products take 7 to 10 days after you approve the design and pay the deposit. Start at least three weeks before you need the bags, to leave time for design and delivery.',
      },
    ],
    related: ['/uses/clothing-store-bags', '/guides/soft-vs-plastic-vs-cloth-bags', '/guides/bags-per-kilo'],
  },

  'cloth-bags': {
    sections: [
      {
        title: 'Sizes and prices of printed non-woven bags',
        paragraphs: [`15 sizes, from ${min('cloth-bags')}. The price is for one piece and includes printing.`],
        table: clothPriceTable,
        image: { src: '/images/cloth-bags-price-list-2026-12.webp', caption: 'Our printed price list (in Arabic), with the same sizes and prices.' },
      },
      {
        title: 'What is non-woven fabric?',
        paragraphs: [
          'It is a fabric whose fibres are pressed together instead of being woven from threads. It is also called spunbond. It is light, prints clearly and can be used more than once. It feels different from cotton and canvas, and the price is different too.',
        ],
      },
      {
        title: 'Where do non-woven bags work best?',
        points: [
          { title: 'Shops and boutiques', text: 'For higher-value purchases, so the bag stays with the customer after the sale.' },
          { title: 'Companies and exhibitions', text: 'For handing out brochures and gifts with the company name and contact details.' },
          { title: 'Small businesses', text: `You order by the piece, not by the kg, starting from ${min('cloth-bags')}.` },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a printed non-woven bag cost?',
        answer: `From ${cheapestClothBag} to ${dearestClothBag}, printed in one colour on one side, according to the ${clothPriceMonth} price list.`,
      },
      {
        question: 'Can you print in more than one colour or on both sides?',
        answer: 'Yes, at a different price from the list. Send us the design and quantity and we will reply with a quote.',
      },
      { question: 'Are the bags made of cotton?', answer: 'No. They are made of non-woven fabric with a die-cut handle.' },
    ],
    related: ['/guides/soft-vs-plastic-vs-cloth-bags', '/uses/online-store-packaging', '/guides/printed-bags-prices'],
  },

  'cellophane-bags': {
    sections: [
      {
        title: 'A clear bag that shows your product and protects it',
        paragraphs: [
          'Customers see the colour and details of the item without opening the bag, so it stays clean and tidy on the shelf. The adhesive tape is on the edge of the bag: peel off the protective strip and fold the edge over to close the bag. You don’t need a sealing machine or separate tape.',
        ],
      },
      {
        title: 'What can you pack in them?',
        points: [
          { title: 'Shirts and folded clothes', text: 'For display in the shop, for storage, or for packing online orders.' },
          { title: 'Gifts and accessories', text: 'The whole item can be seen, and your logo adds a professional touch.' },
          { title: 'Small products', text: 'To keep several pieces together in one tidy pack.' },
        ],
      },
      {
        title: 'How do you choose the size?',
        paragraphs: [
          'Measure the product folded and ready to pack, then add a little space so it goes in easily. Send us the width, length and thickness of the item, and we will help you choose the right bag size.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum order for cellophane bags?',
        answer: `${min('cellophane-bags')}. The bags are light, so each kg holds a large number of them. If you need fewer, ziplock bags start from ${min('ziplock-bags')}.`,
      },
      {
        question: 'Can you print a logo on a clear bag?',
        answer: 'Yes, in one or more colours. We help you choose where the logo goes so it does not cover the product.',
      },
      {
        question: 'What is the difference between cellophane and ziplock bags?',
        answer: 'Cellophane bags close with adhesive tape and suit a pack that is opened once. Ziplock bags have a zip that opens and closes many times.',
      },
    ],
    related: ['/uses/clothing-store-bags', '/uses/online-store-packaging'],
  },

  'ziplock-bags': {
    sections: [
      {
        title: 'A bag your customer can open and close again and again',
        paragraphs: [
          'The zip makes the bag part of the product, not a wrapper that is thrown away after opening. Customers keep it to store the same item or to use for something else, and your logo stays on it.',
        ],
      },
      {
        title: 'Where are ziplock bags used?',
        points: [
          { title: 'Clothes', text: 'For folded items that may be opened for a closer look, then put back on the shelf.' },
          { title: 'Online orders', text: 'A tidy bag inside the shipping package, and a good fit for businesses that start with small quantities.' },
          { title: 'Accessories and small items', text: 'The pieces stay together and nothing gets lost.' },
          { title: 'Storage and organising', text: 'For keeping things in order at home or in the shop.' },
        ],
      },
      {
        title: 'Clear or white?',
        paragraphs: [
          'Clear bags show the product and suit clothes and accessories. White bags make the logo stand out and hide what is inside. Send us a photo of your product and your logo, and we will recommend the better one.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum order for printed ziplock bags?',
        answer: `${min('ziplock-bags')}. It is one of our smallest minimum orders, so it suits new businesses.`,
      },
      {
        question: 'What sizes are available?',
        answer: 'Small, medium and large. Send us your product size in centimetres and we will tell you which is closest.',
      },
      {
        question: 'How long does an order take?',
        answer: '7 to 10 days for most products, after you approve the design and pay the deposit.',
      },
    ],
    related: ['/uses/online-store-packaging', '/uses/clothing-store-bags'],
  },
};
