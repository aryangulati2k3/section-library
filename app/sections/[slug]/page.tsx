import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SectionPlayground } from '@/components/playground/section-playground'
import { getAllSlugs, getSection } from '@/lib/sections'

type SectionPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const section = getSection(slug)

  if (!section) {
    return { title: 'Section not found' }
  }

  return {
    title: section.name,
    description: section.description,
  }
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { slug } = await params
  const section = getSection(slug)

  if (!section) {
    notFound()
  }

  return <SectionPlayground slug={slug} />
}
