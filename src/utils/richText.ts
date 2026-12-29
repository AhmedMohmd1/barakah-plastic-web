/**
 * The details field's formatting, as plain text: `**bold**`, lines that start with
 * "- " for bullet points, and line breaks. No HTML ever leaves the page, so nothing a
 * visitor types can run anywhere it is shown. order-hub reads the same marks
 * (src/lib/rich-text.ts there); change both together.
 */

/** Longest details text, marks included. The same limit as api/lead.ts and order-hub. */
export const DETAILS_MAX_LENGTH = 600;

type Run = { text: string; bold: boolean };
type Line = { bullet: boolean; runs: Run[] };

const BLOCKS = new Set(['DIV', 'P', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);

const isBold = (el: HTMLElement, inherited: boolean): boolean => {
  const weight = el.style.fontWeight;
  if (weight) return weight === 'bold' || weight === 'bolder' || Number(weight) >= 600;
  return inherited || el.tagName === 'B' || el.tagName === 'STRONG';
};

/** One line as text. Spaces stay outside the marks: "**word** " is bold everywhere, "**word **" is not. */
const lineToText = ({ bullet, runs }: Line): string => {
  const merged: Run[] = [];
  for (const run of runs) {
    const last = merged[merged.length - 1];
    // A space between two bold words belongs to them, whatever its own weight.
    if (last && (last.bold === run.bold || !run.text.trim())) last.text += run.text;
    else merged.push({ ...run });
  }
  const text = merged
    .map(({ text: value, bold }) => {
      const [, before, word, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(value)!;
      return bold && word ? `${before}**${word.replace(/\*\*/g, '')}**${after}` : value;
    })
    .join('')
    .trim();
  if (!bullet) return text.replace(/^•\s*/, '- ');
  return text ? `- ${text}` : '';
};

/** What the editor holds, as marked text. */
export const editorToText = (root: HTMLElement): string => {
  const lines: Line[] = [];
  let line: Line | null = null;
  const current = (): Line => (line ??= { bullet: false, runs: [] });
  const endLine = () => {
    if (line) lines.push(line);
    line = null;
  };

  const walk = (node: Node, bold: boolean) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? '').replace(/[\u00a0\t]/g, ' ').replace(/\u200b/g, '').split(/\r?\n/);
      parts.forEach((text, i) => {
        if (i) { current(); endLine(); }
        if (text) current().runs.push({ text, bold });
      });
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    if (node.tagName === 'BR') {
      current();
      endLine();
      return;
    }
    const block = BLOCKS.has(node.tagName);
    if (block) endLine();
    if (node.tagName === 'LI') line = { bullet: true, runs: [] };
    node.childNodes.forEach((child) => walk(child, isBold(node, bold)));
    if (block) endLine();
  };

  root.childNodes.forEach((child) => walk(child, false));
  endLine();
  return lines.map(lineToText).join('\n').replace(/\n{3,}/g, '\n\n').trim();
};

const appendRuns = (parent: HTMLElement, text: string) => {
  text.split(/\*\*(\S(?:.*?\S)?)\*\*/g).forEach((part, i) => {
    if (!part) return;
    if (i % 2) parent.appendChild(document.createElement('b')).textContent = part;
    else parent.appendChild(document.createTextNode(part));
  });
  if (!parent.hasChildNodes()) parent.appendChild(document.createElement('br'));
};

/** Fills the editor from marked text, e.g. when the quote window is opened again. */
export const textToEditor = (root: HTMLElement, text: string) => {
  root.replaceChildren();
  if (!text) return;
  let list: HTMLUListElement | null = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('- ')) {
      list ??= root.appendChild(document.createElement('ul'));
      appendRuns(list.appendChild(document.createElement('li')), line.slice(2));
    } else {
      list = null;
      appendRuns(root.appendChild(document.createElement('div')), line);
    }
  }
};

/** The same text with WhatsApp's own marks: `*bold*`; its bullets are already "- ". */
export const textToWhatsApp = (text: string): string => text.replace(/\*\*(\S(?:.*?\S)?)\*\*/g, '*$1*');
