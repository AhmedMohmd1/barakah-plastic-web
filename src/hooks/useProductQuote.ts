/**
 * Custom hook for managing product quote requests.
 * Owns only the modal open/close state and the selected product — the actual
 * submission (POST to /api/lead) lives inside RequestQuoteModal.
 */

import { useState } from 'react';
import { useLocale } from '@/i18n/useLocale';
import type { Product } from '@/types/product';

export const useProductQuote = () => {
  const { products } = useLocale();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // The id, not the product: its name follows a language switch.
  const [productId, setProductId] = useState<number | null>(null);

  /** Opens the quote request modal, for one product or (without one) with the product picker. */
  const openQuoteModal = (product?: Pick<Product, 'id'>) => {
    setProductId(product?.id ?? null);
    setIsModalOpen(true);
  };

  /**
   * Closes the quote request modal and resets selected product
   */
  const closeQuoteModal = () => {
    setIsModalOpen(false);
    setProductId(null);
  };

  return {
    isModalOpen,
    selectedProduct: products.find((p) => p.id === productId),
    openQuoteModal,
    closeQuoteModal,
  };
};
