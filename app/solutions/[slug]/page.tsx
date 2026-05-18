import { notFound } from 'next/navigation'
import { getVerticalBySlug, VERTICALS_CONFIG } from '@/lib/verticals/config'
import SolutionPageClient from './client'

interface Props {
  params: Promise<{ slug: string }>
}

// Generate all known solution slugs at build time
export function generateStaticParams() {
  return VERTICALS_CONFIG.filter((v) => v.slug !== 'general').map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const vertical = getVerticalBySlug(slug)
  if (!vertical) return {}
  return {
    title: `${vertical.pageTitle} | Geo Disha Digital`,
    description: vertical.pageDescription,
  }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const vertical = getVerticalBySlug(slug)
  if (!vertical) notFound()
  return <SolutionPageClient verticalId={vertical.id} />
}
