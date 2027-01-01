import type { WrittenProductSlug } from '@/constants/products';
import { shared } from '@/content/data';
import { minText } from '@/content/model';
import type { Lang } from '@/i18n/config';

type Slug = WrittenProductSlug;

/**
 * Minimum orders as the written pages say them ("50 كيلو", "100 pieces"). Use these instead
 * of typing the number: it is edited in Order Hub.
 */
export const minimumsIn = (lang: Lang) => {
  const min = (slug: Slug) => minText(shared.minimums[slug], lang);
  return {
    min,
    /** One figure for two products; names both figures once they differ. */
    minOfBoth: (a: Slug, b: Slug) => {
      if (min(a) === min(b)) return min(a);
      return lang === 'ar' ? `${min(a)} أو ${min(b)} حسب النوع` : `${min(a)} or ${min(b)}, depending on the type,`;
    },
    /** The smallest order by the piece. */
    fewestPieces: () => {
      const byPiece = (['cloth-bags', 'ziplock-bags'] as const).filter((s) => shared.minimums[s]?.unit === 'pc');
      const [least] = byPiece.sort((a, b) => (shared.minimums[a].qty ?? 0) - (shared.minimums[b].qty ?? 0));
      return min(least ?? 'cloth-bags');
    },
  };
};
