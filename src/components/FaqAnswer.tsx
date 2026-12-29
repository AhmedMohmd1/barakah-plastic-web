import type { FaqEntry } from '@/content/types';

/** A FAQ answer: a paragraph, or a list whose lines end in a bold value or a link. */
const FaqAnswer = ({ answer }: { answer: FaqEntry['answer'] }) => {
  if (typeof answer === 'string') return <>{answer}</>;
  const list = (
    <ul className="space-y-2 ps-6 list-disc">
      {answer.items.map((item) => (
        <li key={item.before}>
          {item.before}{' '}
          {item.href ? (
            <a
              href={item.href}
              dir={item.dir}
              className="text-primary font-bold underline underline-offset-4 decoration-primary/30 hover:decoration-primary"
            >
              {item.strong}
            </a>
          ) : (
            <span className="text-primary font-bold">{item.strong}</span>
          )}
          {item.after && ` ${item.after}`}
        </li>
      ))}
    </ul>
  );
  if (!answer.intro) return list;
  return (
    <div className="space-y-2">
      <p>{answer.intro}</p>
      {list}
    </div>
  );
};

export default FaqAnswer;
