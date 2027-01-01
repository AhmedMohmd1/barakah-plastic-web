/**
 * Body copy of the use-case pages and guides in English, keyed by their Arabic path. It says
 * what src/content/ar/pageCopy.ts says: change them together. Never add a price, size or claim
 * the owner hasn't confirmed.
 */
import { minimumsIn } from '@/content/minimums';
import type { PagePath } from '@/constants/pages';
import type { PageContent } from '@/content/types';
import { bagsPerKilo, bagWeight } from '@/utils/bagWeight';
import { bagTypesTable, bagsPerKiloTable, cheapestClothBag, clothPriceMonth, clothPriceTable } from './tables';

const { min, minOfBoth, fewestPieces } = minimumsIn('en');

// The example used in the bags-per-kilo guide: a 30×40 cm bag at 50 microns, with 5 cm side gussets and without.
const examplePerKilo = bagsPerKilo(30, 40, 50, 5);
const exampleGrams = Math.round(bagWeight(30, 40, 50, 5));
const flatPerKilo = bagsPerKilo(30, 40, 50);

export const pageCopy: Record<PagePath, PageContent> = {
  '/uses/pharmacy-bags': {
    title: 'Pharmacy bags printed with your pharmacy name',
    intro:
      `We make pharmacy bags in our factory in Qalyub and print your pharmacy name, logo and delivery phone number on them. Orders start from ${min('printed-plastic-bags')}, and we make you a free sample before we produce the order.`,
    productIds: [1, 3, 5],
    sections: [
      {
        title: 'What should you print on a pharmacy bag?',
        paragraphs: [
          'The bag goes into your customer’s home and may stay there for days, so let it answer one question: how do I order from you again?',
        ],
        points: [
          { title: 'Pharmacy name and logo', text: 'In large, clear letters that people can read while the customer carries the bag.' },
          { title: 'Delivery phone number and WhatsApp', text: 'The most important line after the name. Print it large enough to read easily, not in small type at the bottom of the bag.' },
          { title: 'Address and opening hours', text: 'Mention the nearest landmark. If you are open 24 hours, say so.' },
          { title: 'QR code', text: 'Opens a WhatsApp chat or your page directly, so nobody has to type the number.' },
        ],
      },
      {
        title: 'Which type suits a pharmacy?',
        points: [
          {
            title: 'Plastic bag with a die-cut handle',
            text: `The practical choice for everyday sales and delivery. Available in virgin or blended material, with a minimum order of ${min('printed-plastic-bags')}.`,
          },
          {
            title: 'Non-woven fabric bag',
            text: `Suits cosmetics and gifts, because customers use it more than once. From ${min('cloth-bags')}.`,
          },
          {
            title: 'Ziplock bags',
            text: `Open and close many times, and suit small products and accessories. From ${min('ziplock-bags')}.`,
          },
        ],
      },
      {
        title: 'How do you choose the size?',
        paragraphs: [
          'Start from what your customers buy, not from a stock size. Three groups are enough: one or two boxes of medicine, a full prescription, and large purchases such as nappies and cosmetics. Using a large bag for a small purchase raises your cost on every sale, because the bags are priced by weight.',
          'Not sure about the size? Send us a WhatsApp photo of the bag you use now beside a ruler, and we will suggest the size and thickness. Tell us if you want more than one size, and we will work out how to split the quantity.',
        ],
      },
      {
        title: 'How does ordering work?',
        paragraphs: [
          'Send us your pharmacy name, logo and approximate quantity, and we reply with a quote that includes printing. After you approve the design and pay a 50% deposit, most products are ready in 7 to 10 days, and we deliver to your governorate. If you don’t have a design, we make one for you.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum order for printed pharmacy bags?',
        answer: `${min('printed-plastic-bags')} for plastic bags. The number of bags per kg depends on the size and thickness. You can work it out on our page “How many bags are in a kilo?”.`,
      },
      {
        question: 'I have more than one branch. Can you print the phone numbers of all my branches?',
        answer: 'Yes, all the phone numbers can go in one design. If you want a different design for each branch, tell us when you ask for a quote, because it affects the cost.',
      },
      {
        question: 'Can I see a sample before you produce the order?',
        answer: 'Yes. We make you a free sample, and production starts only after you approve the design.',
      },
      {
        question: 'Do you deliver to pharmacies outside Cairo and Qalyubia?',
        answer: 'Yes, we deliver to every governorate in Egypt. You pay for delivery. The cost depends on the governorate, and we tell you the amount with your quote.',
      },
    ],
    related: ['/guides/bags-per-kilo', '/guides/printed-bags-prices'],
  },

  '/uses/clothing-store-bags': {
    title: 'Clothing store bags printed with your logo',
    intro:
      'A bag for your customer to carry, and a clear bag to protect each item on the shelf: we make and print both in one factory. Soft and non-woven bags, plus cellophane and ziplock bags, for clothing shops, shoe shops and boutiques.',
    productIds: [2, 4, 3, 5],
    sections: [
      {
        title: 'What does a clothing store need?',
        points: [
          {
            title: 'Soft bags for everyday sales',
            text: `Smooth and elegant, with an attached handle or one made of the same material. The first choice for clothing and shoe shops, from ${min('soft-bags')}.`,
          },
          {
            title: 'Cellophane bags with adhesive tape for folded items',
            text: `Fully clear, so customers see the colour of the shirt without opening the bag, and the adhesive tape closes it firmly. From ${min('cellophane-bags')}.`,
          },
          {
            title: 'Ziplock bags that open and close again',
            text: `For items that customers look at and then put back on the shelf. The zip closes every time, with no adhesive tape. From ${min('ziplock-bags')}.`,
          },
          {
            title: 'Non-woven bags for higher-value purchases',
            text: `Customers use them after the purchase, so your shop name stays with them. 15 sizes up to 50×60 cm, from ${min('cloth-bags')}.`,
          },
        ],
      },
      { title: 'Compare plastic, soft and non-woven bags', table: bagTypesTable },
      {
        title: 'Order before the season, not in the middle of it',
        paragraphs: [
          'The Eid holidays, the start of the school year and early winter are the busiest times for sales, and the busiest times for factories too. Most products take 7 to 10 days after you approve the design and pay the deposit, plus the time for design and delivery. Start at least three weeks before you need the bags.',
        ],
      },
      {
        title: 'Design tips for clothing store bags',
        points: [
          { title: 'Leave empty space', text: 'One clear logo in the middle of the bag looks more elegant than a bag full of text.' },
          { title: 'Choose the bag colour together with the print colour', text: 'Black on a clear or white bag is always easy to read. Light colours need a dark background.' },
          { title: 'Add your Instagram name or a QR code', text: 'People who see the bag in the street can go straight to your collection.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the best bag for a clothing store?',
        answer: 'Soft bags are the best fit for everyday sales, because they are smooth and look elegant. Use non-woven bags for higher-value purchases or as a gift.',
      },
      {
        question: 'Do you print on cellophane bags too?',
        answer: 'Yes. We print your logo on all our products, in one or more colours, on one or both sides.',
      },
      {
        question: 'Can I order carrier bags and packing bags in one order?',
        answer: 'Yes. Choose “Other / more than one product” in the quote form and write what you need. Each type has its own minimum order.',
      },
      {
        question: 'I don’t have a logo. Can you design one?',
        answer: 'Yes. We design your logo and the bag, or adjust the design you have. If you have a file ready, PDF is best.',
      },
    ],
    related: ['/guides/soft-vs-plastic-vs-cloth-bags', '/guides/printed-bags-prices'],
  },

  '/uses/online-store-packaging': {
    title: 'Packaging bags for online stores, with your logo',
    intro:
      `Online customers never see your shop. They see the bag that arrives. We print your logo on ziplock, cellophane and carrier bags, and some types start from only ${fewestPieces()}.`,
    productIds: [5, 4, 3, 2],
    sections: [
      {
        title: 'Choose the bag by what you sell',
        points: [
          { title: 'Folded clothes', text: 'A cellophane bag with adhesive tape if it will be opened once, or a ziplock bag if you want the customer to keep it.' },
          { title: 'Accessories and small items', text: 'A ziplock bag keeps the pieces together, so nothing gets lost after opening.' },
          { title: 'Gifts and large orders', text: 'A printed non-woven bag becomes part of the gift, and the customer uses it afterwards.' },
          { title: 'Pickup orders and exhibitions', text: 'A soft bag with your logo, with a look close to the bags big stores use.' },
        ],
      },
      {
        title: 'Start with a quantity that matches your sales',
        paragraphs: [
          `If you are just starting, ziplock and non-woven bags are the easiest: the minimum order is ${minOfBoth('cloth-bags', 'ziplock-bags')} for each. As your orders grow, bags priced by weight become a good option: soft bags from ${min('soft-bags')} and cellophane bags from ${min('cellophane-bags')}.`,
          'Work out what you need for two or three months, and add the lead time: 7 to 10 days for most products after you approve the design and pay the deposit. That way you don’t run out of packaging while orders are waiting.',
        ],
      },
      {
        title: 'The product bag is not the shipping bag',
        paragraphs: [
          'Cellophane and ziplock bags protect the product and present it neatly, but they are not the outer shipping package. Put the product in its printed bag first, then in the courier’s bag or a carton. Your bag arrives clean, and it is the first thing the customer sees when they open the parcel.',
        ],
      },
      {
        title: 'What should you print on the bag?',
        points: [
          { title: 'Your logo and page name', text: 'Write the account name exactly as people search for it, so anyone who sees the bag can find you.' },
          { title: 'QR code', text: 'Opens your store or a WhatsApp chat for a new order.' },
          { title: 'A short line from you', text: 'A thank-you or care instructions for the product. One colour is usually enough, and it lowers the printing cost.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I order only 100 bags?',
        answer: `Yes, for ziplock and non-woven bags: the minimum order is ${minOfBoth('cloth-bags', 'ziplock-bags')}. Soft bags start from ${min('soft-bags')}, and cellophane bags from ${min('cellophane-bags')}.`,
      },
      {
        question: 'Which is better for clothes: cellophane or ziplock?',
        answer: 'Cellophane is clear and elegant, closes with adhesive tape, and suits a bag that is opened once. Ziplock opens and closes many times, so the customer keeps it and uses it again.',
      },
      {
        question: 'Do you deliver bags to my governorate?',
        answer: 'Yes, to every governorate in Egypt. You pay for delivery. The cost depends on the governorate, and we tell you the amount with your quote.',
      },
    ],
    related: ['/guides/printed-bags-prices', '/guides/soft-vs-plastic-vs-cloth-bags'],
  },

  '/guides/printed-bags-prices': {
    title: 'Printed plastic bag prices: what sets the price?',
    intro:
      'Printed bags don’t have one price, because every shop needs a different size, thickness and print. This guide explains what sets the price, and how to compare two quotes without being misled by the price per kg.',
    productIds: [1, 2, 3],
    sections: [
      {
        title: 'What sets the price',
        points: [
          { title: 'Material', text: 'Virgin material has a cleaner colour and costs more than blended material, which contains some recycled plastic.' },
          { title: 'Thickness', text: 'A thicker bag is heavier and stronger, and you get fewer bags per kg.' },
          { title: 'Size', text: 'A larger bag uses more material, so it costs more even at the same price per kg.' },
          { title: 'Printing', text: 'The number of colours, and printing on one or both sides.' },
          { title: 'Quantity', text: 'The machine and the print are set up once per order, so a larger quantity spreads that cost over more bags.' },
          { title: 'Delivery', text: 'Depends on the governorate. Always ask: does the price include delivery or not?' },
        ],
      },
      {
        title: 'Compare the price per bag, not per kg',
        paragraphs: [
          'Plastic bags are sold by the kg, but you use them one by one. A quote may have a lower price per kg because the bag is thicker, so you get fewer bags and pay more for each one.',
          'The sum is simple: price per bag = price per kg ÷ number of bags per kg. An example, with numbers for illustration only: if a kg costs EGP 100 and holds 80 bags, each bag costs EGP 1.25. If a kg costs EGP 90 and holds 60 bags, each bag costs EGP 1.50, so the “cheaper” quote costs more.',
        ],
      },
      {
        title: 'Prices of printed non-woven bags',
        paragraphs: ['Non-woven fabric bags are priced by the piece and come in set sizes, so we publish the full price list:'],
        table: clothPriceTable,
      },
      {
        title: 'How can you lower the cost?',
        points: [
          { title: 'Print in one colour', text: 'A one-colour logo on the right background looks professional and lowers the printing cost.' },
          { title: 'Choose the size you really need', text: 'Check what goes in the bag. Every extra centimetre is material you pay for.' },
          { title: 'Combine what you need in one order', text: 'One order that lasts two months is better than two small orders with the same design.' },
          { title: 'Prepare the design before you order', text: 'A clear PDF file saves time on changes. If you don’t have a design, we help you prepare one.' },
        ],
      },
      {
        title: 'What should you send to get an accurate price?',
        paragraphs: [
          'Send the bag type, the size in centimetres or a photo of a similar bag, the approximate quantity, the number of logo colours, and your governorate. We reply with a quote that covers the bags and the printing, and we tell you the delivery cost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price per kg of printed plastic bags?',
        answer: 'It depends on the material, thickness, size, number of print colours and quantity, and it changes with material prices. Send us the specifications and we will reply with a price for your order.',
      },
      { question: 'Does the price include printing?', answer: 'Yes. Our quote covers the bags and the printing of your logo.' },
      {
        question: 'What is the smallest quantity you can print?',
        answer: `${minOfBoth('printed-plastic-bags', 'soft-bags')} for plastic and soft bags, ${minOfBoth('cloth-bags', 'ziplock-bags')} for non-woven and ziplock bags, and ${min('cellophane-bags')} for cellophane bags.`,
      },
      { question: 'How do I pay?', answer: 'A 50% deposit when you confirm the order, and the rest on delivery. We accept cash, InstaPay and Vodafone Cash.' },
    ],
    related: ['/guides/bags-per-kilo', '/guides/soft-vs-plastic-vs-cloth-bags'],
  },

  '/guides/bags-per-kilo': {
    title: 'How many plastic bags are in a kilo?',
    intro:
      'Three things decide the number of plastic bags in a kg: the size, the thickness and the side gussets. Work it out here before you order, so you know how many kilos your shop needs and what each bag costs you.',
    productIds: [1, 2],
    sections: [
      { title: 'Calculate the number of plastic bags per kg', calculator: true },
      { title: 'Quick table for bags with no side gussets', table: bagsPerKiloTable },
      {
        title: 'How the calculation works',
        paragraphs: [
          'Bag weight in grams, with sizes in cm = (width + 2 × gusset on each side) × length × 2 (two sides) × thickness in microns × 0.92 ÷ 10,000. The 0.92 is roughly the density of the plastic used in bags. Then divide 1,000 by the bag weight to get the number of bags per kg.',
          `For example, a 30×40 cm bag at 50 microns with a 5 cm gusset on each side weighs about ${exampleGrams} g, which gives about ${examplePerKilo} bags per kg. The same bag with no gussets gives about ${flatPerKilo}.`,
        ],
      },
      {
        title: 'Why is the real number different?',
        points: [
          { title: 'How the gusset is measured', text: 'The calculator asks for the depth of the fold on one side. If you enter the gusset opened out, the result is lower than the real number.' },
          { title: 'Handle', text: 'An attached handle adds weight. A die-cut handle takes a little away.' },
          { title: 'How the thickness is stated', text: 'Ask the supplier: is the thickness for one side or for both sides together? The difference can double or halve the number of bags.' },
        ],
      },
      {
        title: 'How many kilos does your shop need?',
        paragraphs: [
          `Multiply your average number of customers per day by your working days per month, then divide by the number of bags per kg. A shop with 100 customers a day needs about 3,000 bags a month. At ${flatPerKilo} bags per kg, that is about 33 kg a month${min('printed-plastic-bags') === '50 kg' ? ', so our minimum order of 50 kg lasts about a month and a half' : ''}.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'How many bags are in 50 kg?',
        answer: `Multiply the number of bags per kg by 50. At 30×40 cm and 50 microns, with no side gussets, you get about ${flatPerKilo} bags per kg, so 50 kg is about 4,500 bags.`,
      },
      {
        question: 'Is a thicker bag always better?',
        answer: 'No. The right thickness is strong enough for what you put in the bag, and no thicker, because every extra micron means fewer bags per kg. Tell us the weight of what you sell and we will suggest a thickness.',
      },
      {
        question: 'Are non-woven bags sold by the kg?',
        answer: `No. Non-woven fabric bags and ziplock bags are ordered by the piece, with a minimum order of ${minOfBoth('cloth-bags', 'ziplock-bags')}.`,
      },
    ],
    related: ['/guides/printed-bags-prices', '/uses/pharmacy-bags'],
  },

  '/guides/soft-vs-plastic-vs-cloth-bags': {
    title: 'Soft, plastic and non-woven bags: what is the difference?',
    intro:
      'All three types carry your logo, but each one suits a different kind of shop. This is a short comparison from a factory that makes all three, so we have no reason to push you towards one of them.',
    productIds: [1, 2, 3],
    sections: [
      { title: 'The comparison in one table', table: bagTypesTable },
      {
        title: 'When should you choose printed plastic bags?',
        paragraphs: [
          'When you sell in large numbers every day and need a practical bag with your name and number, as pharmacies and shops with home delivery do. You can control the cost by choosing virgin or blended material, and only the thickness you need.',
        ],
      },
      {
        title: 'When should you choose soft bags?',
        paragraphs: [
          `When the look of the bag is part of your shop’s image. They are made of low-density plastic (LDPE), so they are softer and smoother in the hand. They are the usual choice for clothing shops, shoe shops and boutiques, and the minimum order is ${min('soft-bags')}${min('soft-bags') === min('printed-plastic-bags') ? ', the same as plastic bags' : ''}.`,
        ],
      },
      {
        title: 'When should you choose non-woven bags?',
        paragraphs: [
          `When you want the customer to keep the bag. Non-woven fabric is reusable, so your logo is still seen after the day of the purchase. Each piece costs more than a plastic bag, so it suits gifts, events and higher-value purchases. The advantage for small businesses is that orders start from ${min('cloth-bags')}.`,
        ],
      },
      {
        title: 'Can you use two types together?',
        paragraphs: [
          'Yes, and it is often the most economical choice: a plastic or soft bag for every sale, and a non-woven bag for customers who spend over a certain amount. Print the same logo on both so your shop looks the same everywhere.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What are soft bags?',
        answer: 'Bags made of low-density plastic (LDPE), smooth and flexible, often used in clothing and shoe shops.',
      },
      {
        question: 'What does non-woven fabric mean?',
        answer: 'A fabric whose fibres are pressed together instead of being woven from threads. It is light, can be printed on and can be used more than once. It is not cotton.',
      },
      {
        question: 'Which type is cheapest?',
        answer: `Plastic and soft bags are priced by the kg. Non-woven bags are priced by the piece, starting from ${cheapestClothBag} (${clothPriceMonth} price list). Send us the size and quantity and we will work out the cost of each type.`,
      },
    ],
    related: ['/uses/clothing-store-bags', '/guides/printed-bags-prices'],
  },
};
