/**
 * Single source of truth for all shared types.
 * Import VerticalType from here — never redefine it locally in components.
 */

export type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

export interface VerticalMeta {
  id: VerticalType
  /** URL slug used in /solutions/[slug] */
  slug: string
  /** Human-readable label shown in nav / switcher */
  label: string
  /** Page <title> suffix */
  pageTitle: string
  /** Page <meta name="description"> */
  pageDescription: string
}
