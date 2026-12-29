import { useCallback, useEffect, useRef, useState } from 'react';
import { Bold, List } from 'lucide-react';
import { useLocale } from '@/i18n/useLocale';
import { cn } from '@/lib/utils';
import type { FieldError } from '@/utils/validation';
import { DETAILS_MAX_LENGTH, editorToText, textToEditor } from '@/utils/richText';

interface RichTextFieldProps {
  id: string;
  label: string;
  /** Marked text, see utils/richText.ts. */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: FieldError;
}

type Format = 'bold' | 'insertUnorderedList';

const TOOLS: { format: Format; label: 'form.editor.bold' | 'form.editor.bullets'; icon: typeof Bold; iconClass?: string }[] = [
  { format: 'bold', label: 'form.editor.bold', icon: Bold },
  { format: 'insertUnorderedList', label: 'form.editor.bullets', icon: List, iconClass: 'rtl:-scale-x-100' },
];

/** The length shows once this much is written, so it isn't noise on a short note. */
const SHOW_LENGTH_FROM = DETAILS_MAX_LENGTH * 0.8;

const elementOf = (node: Node | null): Element | null => (node instanceof Element ? node : node?.parentElement ?? null);

/**
 * The field grows with the text, so the line being typed can slide under a bar fixed over
 * the bottom of the form. The dialog reserves that space with `scroll-padding-bottom`.
 */
const keepCaretInView = (editor: HTMLElement) => {
  const dialog = editor.closest<HTMLElement>('[role="dialog"]');
  const selection = document.getSelection();
  if (!dialog || !selection?.rangeCount) return;
  const range = selection.getRangeAt(0);
  // An empty line has no caret box of its own; its element does.
  const caret = Array.from(range.getClientRects()).pop() ?? elementOf(range.endContainer)?.getBoundingClientRect();
  if (!caret) return;
  const limit = dialog.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(dialog).scrollPaddingBottom) || 0);
  if (caret.bottom > limit) dialog.scrollTop += caret.bottom - limit;
};

/**
 * A small text editor: bold, bullet points and new lines. It grows with the text.
 *
 * It uses the browser's own editing (contentEditable + execCommand) rather than an editor
 * library: the contact form is on the home page, and a library would weigh more than the
 * rest of the form. execCommand is marked deprecated but every browser supports it, and it
 * keeps undo and phone keyboards working.
 */
export const RichTextField = ({ id, label, value, onChange, placeholder, error }: RichTextFieldProps) => {
  const { t } = useLocale();
  const editorRef = useRef<HTMLDivElement>(null);
  /** The text the editor holds now; a different `value` came from outside (a cleared form). */
  const heldRef = useRef('');
  const [active, setActive] = useState<Record<Format, boolean>>({ bold: false, insertUnorderedList: false });
  const [hasContent, setHasContent] = useState(false);

  /** An empty bullet point or a second line also hides the placeholder, which would lie under it. */
  const readContent = (editor: HTMLElement) =>
    setHasContent(Boolean(editor.textContent) || editor.querySelector('li') !== null || editor.querySelectorAll('br').length > 1);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || value === heldRef.current) return;
    textToEditor(editor, value);
    heldRef.current = value;
    readContent(editor);
  }, [value]);

  const readFormat = useCallback(() => {
    const node = document.getSelection()?.anchorNode;
    if (!node || !editorRef.current?.contains(node)) return;
    setActive({
      bold: document.queryCommandState('bold'),
      // Chrome keeps saying "list" for a line typed after one, so look at the text itself.
      insertUnorderedList: Boolean(elementOf(node)?.closest('li')),
    });
  }, []);

  useEffect(() => {
    document.addEventListener('selectionchange', readFormat);
    return () => document.removeEventListener('selectionchange', readFormat);
  }, [readFormat]);

  // Only bold and bullet points are kept, so the other shortcuts (Ctrl+I, Ctrl+U) do nothing.
  // A native listener: React's onBeforeInput is not the browser's beforeinput event.
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const refuse = (e: InputEvent) => {
      if (e.inputType.startsWith('format') && e.inputType !== 'formatBold') e.preventDefault();
    };
    editor.addEventListener('beforeinput', refuse);
    return () => editor.removeEventListener('beforeinput', refuse);
  }, []);

  const handleInput = () => {
    const editor = editorRef.current;
    if (!editor) return;
    readContent(editor);
    readFormat();
    keepCaretInView(editor);
    heldRef.current = editorToText(editor);
    onChange(heldRef.current);
  };

  const applyFormat = (format: Format) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    document.execCommand(format);
    readFormat();
    handleInput();
  };

  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  const lengthId = `${id}-length`;
  const showLength = value.length >= SHOW_LENGTH_FROM;

  return (
    <div className="space-y-2">
      {/* Not a <label>: those only work on native inputs. */}
      <div id={labelId} className="text-sm font-bold leading-normal" onClick={() => editorRef.current?.focus()}>
        {label}
      </div>

      <div
        className={cn(
          'overflow-hidden rounded-xl border bg-card transition-all duration-200 focus-within:ring-2',
          error
            ? 'border-destructive focus-within:ring-destructive/20'
            : 'border-input focus-within:border-secondary focus-within:ring-secondary/30',
        )}
      >
        <div role="group" aria-label={t('form.editor.toolbar')} className="flex gap-1 border-b border-border p-1">
          {TOOLS.map(({ format, label: name, icon: Icon, iconClass }) => (
            <button
              key={format}
              type="button"
              aria-label={t(name)}
              title={t(name)}
              aria-pressed={active[format]}
              aria-controls={id}
              // Keeps the selection (and the phone keyboard) where it is.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyFormat(format)}
              className={cn(
                'inline-flex h-10 w-11 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                active[format] ? 'bg-secondary/15 text-secondary-ink' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon className={cn('h-5 w-5', iconClass)} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="relative">
          {!hasContent && placeholder && (
            <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              {placeholder}
            </p>
          )}
          <div
            ref={editorRef}
            id={id}
            role="textbox"
            aria-multiline="true"
            aria-labelledby={labelId}
            aria-placeholder={placeholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={[error && errorId, showLength && lengthId].filter(Boolean).join(' ') || undefined}
            tabIndex={0}
            contentEditable
            onInput={handleInput}
            onPaste={(e) => {
              // Text only: no colours, fonts or pictures from other pages.
              e.preventDefault();
              document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
            }}
            onDrop={(e) => e.preventDefault()}
            className="relative min-h-24 px-4 py-3 text-start text-sm leading-relaxed text-foreground outline-none [overflow-wrap:anywhere] [&_b]:font-bold [&_li]:ps-1 [&_strong]:font-bold [&_ul]:list-disc [&_ul]:ps-5"
          />
        </div>
      </div>

      {showLength && (
        <p id={lengthId} className={cn('text-sm', value.length > DETAILS_MAX_LENGTH ? 'text-destructive' : 'text-muted-foreground')}>
          {t('form.editor.length', { used: value.length, max: DETAILS_MAX_LENGTH })}
        </p>
      )}
      {error && <p id={errorId} role="alert" className="text-sm text-destructive">{t(error)}</p>}
    </div>
  );
};
