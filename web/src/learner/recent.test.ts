import { describe, expect, it } from 'vitest';
import type { HomeworkSet } from '../types';
import { recentSheets } from './recent';

const entry = { id: 'a', basque: 'a', translations: { es: ['a'] }, note: null, group: null, emoji: null, image: null };
const set = (id: string, receivedOn: string | null, extra: Partial<HomeworkSet> = {}): HomeworkSet => ({
  id, kind: 'sheet', title: id, receivedOn, description: null, sample: false, groups: [], entries: [entry], ...extra,
});

describe('recentSheets', () => {
  it('keeps sheets of the last 14 days, newest first', () => {
    const sets = [set('old', '2026-11-01'), set('edge', '2026-11-02'), set('new', '2026-11-12'), set('future', '2026-11-20'), set('undated', null)];
    expect(recentSheets(sets, '2026-11-16').map((s) => s.id)).toEqual(['new', 'edge']);
  });

  it('skips topics, samples and empty sheets', () => {
    const sets = [set('topic', '2026-11-12', { kind: 'topic' }), set('sample', '2026-11-12', { sample: true }), set('empty', '2026-11-12', { entries: [] })];
    expect(recentSheets(sets, '2026-11-16')).toEqual([]);
  });
});
