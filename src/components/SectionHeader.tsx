import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Optional link or button shown opposite the title on wide screens. */
  action?: React.ReactNode;
  /** `dark` for sections on the navy band. */
  tone?: 'light' | 'dark';
  className?: string;
  /** Fade in on scroll. Needs a `useScrollAnimation` ref on an ancestor; turn off where there is none. */
  animate?: boolean;
}

/**
 * The one header every landing section uses: eyebrow with the logo triangle,
 * a large title aligned to the reading start, an optional intro, and an optional action.
 */
const SectionHeader = ({ eyebrow, title, intro, action, tone = 'light', className, animate = true }: SectionHeaderProps) => (
  <div className={cn('mb-12 md:mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between', animate && 'scroll-animate', className)}>
    <div className="max-w-2xl">
      <span className={cn('eyebrow', tone === 'dark' && '!text-white/75')}>{eyebrow}</span>
      <h2 className={cn('heading-2 text-balance', tone === 'dark' ? 'text-white' : 'text-foreground')}>{title}</h2>
      {intro && (
        <p className={cn('mt-4 text-lg leading-relaxed', tone === 'dark' ? 'text-white/75' : 'text-muted-foreground')}>
          {intro}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default SectionHeader;
