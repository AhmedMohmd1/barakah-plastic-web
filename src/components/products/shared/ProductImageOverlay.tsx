import React from 'react';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProductImageOverlayProps {
  onViewDetails: () => void;
  /** Pass the hover classes that reveal it (e.g. group-hover:opacity-100); it starts hidden. */
  className?: string;
}

const ProductImageOverlay: React.FC<ProductImageOverlayProps> = ({
  onViewDetails,
  className,
}) => {
  // Mouse shortcut only: it duplicates the visible "المزيد من التفاصيل" button,
  // so it stays out of the tab order and the accessibility tree.
  return (
    <div aria-hidden="true" className={cn(
      "absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300",
      className,
    )}>
      <Button
        variant="secondary"
        size="icon"
        className="rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 hover:scale-110 transition-all"
        onClick={onViewDetails}
        tabIndex={-1}
      >
        <Eye className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default ProductImageOverlay;
