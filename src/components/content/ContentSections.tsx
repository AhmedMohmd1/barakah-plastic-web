import React from 'react';
import FaqItem from '@/components/FaqItem';
import PageLinks from '@/components/PageLinks';
import { useLocale } from '@/i18n/useLocale';
import type { Content, ContentTable } from '@/content/types';
import BagsPerKiloCalculator from './BagsPerKiloCalculator';

const Table = ({ table }: { table: ContentTable }) => (
  <figure>
    {/* Focusable so keyboard users can scroll a table wider than the screen. */}
    <div
      className="overflow-x-auto rounded-2xl border border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      tabIndex={0}
      role="region"
      aria-label={table.caption}
    >
      <table className="w-full border-collapse text-right text-sm sm:text-base">
        <caption className="border-b border-border bg-muted px-4 py-3 text-right text-sm font-bold text-secondary-ink">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-b border-primary/15">
            {table.head.map((cell) => (
              <th key={cell} scope="col" className="px-2 py-3 first:ps-4 sm:px-4 font-cairo font-bold text-foreground">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-b border-primary/10 last:border-b-0">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3 pe-2 ps-4 sm:px-4 font-bold text-foreground">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-2 py-3 sm:px-4 text-muted-foreground">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.note && <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{table.note}</figcaption>}
  </figure>
);

/** Headed text sections, then questions, then related links: used by guides, use-case and product pages. */
const ContentSections = ({ content }: { content: Content }) => {
  const { pages } = useLocale();
  const related = content.related.flatMap((path) => pages.filter((p) => p.path === path));

  return (
    <div className="max-w-3xl space-y-14">
      {content.sections.map((section) => (
        <section key={section.title}>
          <h2 className="heading-3 mb-5 font-bold text-balance text-foreground">{section.title}</h2>
          <div className="space-y-5">
            {section.paragraphs?.map((text) => (
              <p key={text} className="text-lg leading-relaxed text-muted-foreground">
                {text}
              </p>
            ))}
            {section.points && (
              <ul className="space-y-5">
                {section.points.map((point) => (
                  <li key={point.title}>
                    <h3 className="tri-mark font-cairo text-lg font-bold text-foreground">{point.title}</h3>
                    <p className="mt-1 text-lg leading-relaxed text-muted-foreground">{point.text}</p>
                  </li>
                ))}
              </ul>
            )}
            {section.calculator && <BagsPerKiloCalculator />}
            {section.table && <Table table={section.table} />}
          </div>
        </section>
      ))}

      {content.faqs.length > 0 && (
        <section>
          <h2 className="heading-3 mb-5 font-bold text-foreground">أسئلة شائعة</h2>
          <div className="border-t border-primary/15">
            {content.faqs.map((faq) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="heading-3 mb-5 font-bold text-foreground">اقرأ أيضًا</h2>
          <PageLinks pages={related} />
        </section>
      )}
    </div>
  );
};

export default ContentSections;
