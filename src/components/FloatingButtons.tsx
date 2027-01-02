import React from 'react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { WHATSAPP_URL } from '@/constants/company';
import { useLocale } from '@/i18n/useLocale';

/** One floating action on desktop: WhatsApp, in the brand navy rather than WhatsApp green. */
const FloatingButtons = () => {
  const { t } = useLocale();
  return (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 end-6 z-50 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white ring-2 ring-white shadow-lg transition-transform hover:scale-105 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 print:hidden"
    aria-label={t('common.whatsappUs')}
    title={t('common.whatsappUs')}
  >
    <WhatsAppIcon className="h-6 w-6" />
  </a>
  );
};

export default FloatingButtons;
