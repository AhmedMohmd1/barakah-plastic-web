import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/useLocale';
import { cn } from '@/lib/utils';

/**
 * The arrow that means "go on": it points and slides the way the text runs, left in Arabic and
 * right in English. The slide happens when the parent has the `group` class.
 */
const ForwardArrow = ({ className }: { className?: string }) => {
  const { dir } = useLocale();
  const Icon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <Icon
      className={cn(
        'transition-transform motion-reduce:transition-none',
        dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
        className,
      )}
      aria-hidden="true"
    />
  );
};

export default ForwardArrow;
