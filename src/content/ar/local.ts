import { draft } from '@/content/data';
import generated from '@/content/generated/ar.json';
import type { LocalContent } from '@/content/model';

/** The words edited in Order Hub, in this language. */
export const local = draft?.ar ?? (generated as LocalContent);
