import { draft } from '@/content/data';
import generated from '@/content/generated/en.json';
import type { LocalContent } from '@/content/model';

/** The words edited in Order Hub, in this language. */
export const local = draft?.en ?? (generated as LocalContent);
