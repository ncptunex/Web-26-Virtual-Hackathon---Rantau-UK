// content.json is the single source of truth and is read-only.
// It stays at the repository root; this module only imports and types it.
import raw from '../../content.json';

export const content = raw;
export type Content = typeof raw;
export type Member = Content['committee']['members'][number];
export type Milestone = Content['history']['milestones'][number];

export const DEMO_LABEL = 'Demo content — fictional organisation';

/** Splits "5,800+" into a count target and suffix. Years (1998) are not counted up. */
export function countSpec(value: string): { n: number; suffix: string } | null {
  const m = /^([\d,]+)(\D*)$/.exec(value.trim());
  if (!m) return null;
  const digits = m[1]!;
  const n = Number(digits.replace(/,/g, ''));
  if (!digits.includes(',') && n >= 1900 && n <= 2100) return null;
  return { n, suffix: m[2] ?? '' };
}

/** Two-letter monogram from a name. */
export function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase();
}

/** Stable id from a string. */
export function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
