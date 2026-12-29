import { COMPANY_EMAIL, COMPANY_PHONE_INTL, COMPANY_PHONE_TEL } from '@/constants/company';
import type { FaqEntry } from '@/content/types';

/** The home page FAQ in English. It says what src/content/ar/faq.ts says: change them together. */
export const faqs: FaqEntry[] = [
  {
    question: 'What is the minimum order?',
    text: 'Plastic bags of any kind, including soft bags: 50 kg. Non-woven fabric bags: 100 pieces. Cellophane bags: 100 kg. Ziplock bags: 100 pieces.',
    answer: {
      items: [
        { before: 'Plastic bags of any kind, including soft bags:', strong: '50 kg' },
        { before: 'Non-woven fabric bags:', strong: '100 pieces' },
        { before: 'Cellophane bags:', strong: '100 kg' },
        { before: 'Ziplock bags:', strong: '100 pieces' },
      ],
    },
  },
  {
    question: 'How long does an order take?',
    answer:
      '7 to 10 days for most products. The time starts after you approve the design and pay the deposit.',
  },
  {
    question: 'Do you deliver to my governorate, and who pays for delivery?',
    answer:
      'We deliver to every governorate in Egypt. You pay for delivery. The cost depends on the governorate, and we tell you the amount with your quote.',
  },
  {
    question: 'How do I pay?',
    answer:
      'You pay 50% of the order value as a deposit when you confirm, and the rest on delivery. We accept cash, InstaPay and Vodafone Cash.',
  },
  {
    question: 'Do you print my logo on the bags?',
    answer:
      'Yes. We print your logo or brand name on all our products, in one or more colours, on one or both sides.',
  },
  {
    question: 'Does the price include printing?',
    answer: 'Yes. Your quote covers both the bag and printing your logo on it.',
  },
  {
    question: 'Can I get a sample before I order?',
    answer: 'Yes. We make you a free sample before we produce your order.',
  },
  {
    question: "I don’t have a design ready. Can you help?",
    answer:
      'Yes. We can adjust your design or make one from scratch, and we design your logo too if you don’t have one. If you already have a file, PDF is best.',
  },
  {
    question: 'How do I order?',
    text: `Call us or message us on WhatsApp at ${COMPANY_PHONE_INTL}, email ${COMPANY_EMAIL}, or fill in the quote request form on the website.`,
    answer: {
      intro: 'Choose whichever is easiest for you:',
      items: [
        { before: 'Phone or WhatsApp:', strong: COMPANY_PHONE_INTL, href: COMPANY_PHONE_TEL, dir: 'ltr' },
        { before: 'Email:', strong: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
        { before: 'Or fill in the', strong: 'quote request form', href: '#contact', after: 'at the bottom of this page.' },
      ],
    },
  },
];
