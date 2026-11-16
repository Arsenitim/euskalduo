import type { HomeworkSet } from '../types';
import { addDays } from './scheduler';

/** A sheet counts as new for this many days after it arrived. */
export const RECENT_DAYS = 14;

/**
 * School sheets that arrived in the last RECENT_DAYS days, newest first.
 * Only this "Lo nuevo" shortcut looks at dates; lessons never do.
 */
export function recentSheets(sets: HomeworkSet[], today: string): HomeworkSet[] {
  const from = addDays(today, -RECENT_DAYS);
  return sets
    .filter((s) => s.kind === 'sheet' && !s.sample && s.entries.length > 0 && s.receivedOn !== null && s.receivedOn >= from && s.receivedOn <= today)
    .sort((a, b) => (b.receivedOn ?? '').localeCompare(a.receivedOn ?? '') || a.title.localeCompare(b.title, 'eu'));
}
