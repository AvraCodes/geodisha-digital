/**
 * Vertical registry — the single place to add, remove, or reorder solution verticals.
 *
 * To add a new vertical:
 *   1. Add its ID to VerticalType in lib/types.ts
 *   2. Add a VerticalMeta entry here
 *   3. Add its content block to lib/verticals/content.ts
 *   4. That's it — the dynamic route /solutions/[slug] and all sections pick it up automatically.
 */

import {
  Sparkles,
  BookOpen,
  Film,
  Activity,
  Utensils,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react'
import type { VerticalType, VerticalMeta } from '@/lib/types'

export interface VerticalConfig extends VerticalMeta {
  icon: LucideIcon
}

export const VERTICALS_CONFIG: VerticalConfig[] = [
  {
    id: 'general',
    slug: 'general',
    label: 'B2B/General',
    pageTitle: 'Analytics-Driven Growth Systems',
    pageDescription:
      'GeoDisha Digital helps B2B organisations build intelligence-led branding and demand systems that turn visibility into predictable growth.',
    icon: Sparkles,
  },
  {
    id: 'education',
    slug: 'education',
    label: 'Universities',
    pageTitle: 'University Growth & Admissions',
    pageDescription:
      'Analytics-backed growth partner for universities — turning visibility into credibility and enquiries into enrolments.',
    icon: BookOpen,
  },
  {
    id: 'film',
    slug: 'entertainment',
    label: 'Film & Media',
    pageTitle: 'Cinematic Entertainment Promotion',
    pageDescription:
      'Data-led movie marketing systems that maximise opening-weekend velocity and streaming performance.',
    icon: Film,
  },
  {
    id: 'rcm',
    slug: 'healthcare',
    label: 'Healthcare & RCM',
    pageTitle: 'Healthcare & RCM Demand Systems',
    pageDescription:
      'Behaviour-driven qualification systems that help medical billing and RCM firms replace volume campaigns with high-quality leads.',
    icon: Activity,
  },
  {
    id: 'fnb',
    slug: 'food-and-beverage',
    label: 'Food & Beverage',
    pageTitle: 'Food & Beverage Local Footfall',
    pageDescription:
      'Local SEO and geofenced paid-ad systems that turn hungry nearby searches into loyal, repeat diners.',
    icon: Utensils,
  },
  {
    id: 'retail',
    slug: 'retail',
    label: 'Retail Brands',
    pageTitle: 'Retail Conversion Optimisation',
    pageDescription:
      'Omnichannel, precision retail marketing engineered to drive real transactional growth — online and in-store.',
    icon: ShoppingBag,
  },
]

/** Lookup by vertical id  */
export const getVerticalById = (id: VerticalType): VerticalConfig =>
  VERTICALS_CONFIG.find((v) => v.id === id)!

/** Lookup by URL slug */
export const getVerticalBySlug = (slug: string): VerticalConfig | undefined =>
  VERTICALS_CONFIG.find((v) => v.slug === slug)
