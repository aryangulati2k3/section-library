import { heroDefaultValues, heroSection } from './hero'

import type { PlaygroundValues, SectionDefinition } from './types'

export type { CtaValue, PlaygroundValues, PropDoc, PropField, SectionDefinition } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registry: SectionDefinition<any>[] = [heroSection]

export const sections = registry

export const sectionsBySlug = Object.fromEntries(
  registry.map((section) => [section.slug, section]),
) as Record<string, SectionDefinition<object>>

export function getSection(slug: string) {
  return sectionsBySlug[slug]
}

export function getAllSlugs() {
  return registry.map((section) => section.slug)
}

export function getDefaultPlaygroundValues(slug: string): PlaygroundValues | undefined {
  if (slug === 'hero') return heroDefaultValues()
  return undefined
}
