import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { SitePage } from '@/constants/pages';
import { cn } from '@/lib/utils';

interface PageLinksProps {
  pages: SitePage[];
  className?: string;
}

/** Links to use-case pages and guides: a title, one line under it, hairlines between. */
const PageLinks = ({ pages, className }: PageLinksProps) => (
  <ul className={cn('border-t border-primary/15', className)}>
    {pages.map((page) => (
      <li key={page.path} className="border-b border-primary/15">
        <Link
          to={page.path}
          className="group flex min-h-11 items-center justify-between gap-4 rounded py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>
            <span className="block font-cairo text-lg font-bold text-foreground transition-colors group-hover:text-secondary-ink">
              {page.label}
            </span>
            <span className="mt-1 block leading-relaxed text-muted-foreground">{page.summary}</span>
          </span>
          <ArrowLeft
            className="h-5 w-5 shrink-0 text-secondary-ink transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </li>
    ))}
  </ul>
);

export default PageLinks;
