import { HeroSection, type HeroSectionProps } from '@/sections/hero/HeroSection'

import { formatJsxUsage } from './format-code'
import type { CtaValue, PlaygroundValues, SectionDefinition } from './types'

function toCta(value: PlaygroundValues[string]) {
  const cta = value as CtaValue
  if (!cta?.enabled || !cta.label.trim()) return undefined
  return { label: cta.label, href: cta.href || '#' }
}

function ctaDefaults(label: string, href: string): CtaValue {
  return { enabled: true, label, href }
}

export const heroSection: SectionDefinition<HeroSectionProps> = {
  slug: 'hero',
  name: 'Hero',
  description:
    'A centered hero with optional eyebrow, headline, description, and up to two call-to-action links.',
  usage:
    'Use this at the top of landing pages when you need a focused headline, supporting copy, and one or two calls to action. The eyebrow is optional, and either CTA can be hidden from the playground.',
  component: HeroSection,
  defaultProps: {
    eyebrow: 'Section Library',
    title: 'Build pages from reusable sections',
    description:
      'Copy sections into your Next.js app or install the package when it ships. Tweak props live on this page.',
    primaryCta: { label: 'Get started', href: '#' },
    secondaryCta: { label: 'View on GitHub', href: 'https://github.com' },
  },
  fields: [
    { type: 'text', key: 'eyebrow', label: 'Eyebrow', placeholder: 'Optional label above the title' },
    { type: 'text', key: 'title', label: 'Title' },
    {
      type: 'textarea',
      key: 'description',
      label: 'Description',
      placeholder: 'Supporting copy under the headline',
    },
    { type: 'cta', key: 'primaryCta', label: 'Primary CTA' },
    { type: 'cta', key: 'secondaryCta', label: 'Secondary CTA' },
  ],
  propDocs: [
    {
      name: 'eyebrow',
      type: 'string',
      description: 'Optional label displayed above the headline.',
      defaultValue: 'undefined',
    },
    {
      name: 'title',
      type: 'string',
      required: true,
      description: 'Main headline for the hero section.',
      defaultValue: '"Build pages from reusable sections"',
    },
    {
      name: 'description',
      type: 'string',
      required: true,
      description: 'Supporting copy shown below the headline.',
      defaultValue: '"Copy sections into your Next.js app..."',
    },
    {
      name: 'primaryCta',
      type: '{ label: string; href: string }',
      description: 'Primary call-to-action button.',
      defaultValue: '{ label: "Get started", href: "#" }',
    },
    {
      name: 'secondaryCta',
      type: '{ label: string; href: string }',
      description: 'Secondary outline call-to-action button.',
      defaultValue: '{ label: "View on GitHub", href: "https://github.com" }',
    },
  ],
  buildProps(values) {
    const eyebrow = String(values.eyebrow ?? '').trim()

    return {
      eyebrow: eyebrow || undefined,
      title: String(values.title ?? ''),
      description: String(values.description ?? ''),
      primaryCta: toCta(values.primaryCta),
      secondaryCta: toCta(values.secondaryCta),
    }
  },
  buildCode(values) {
    return formatJsxUsage('HeroSection', '@/sections/hero/HeroSection', this.buildProps(values))
  },
}

export function heroDefaultValues(): PlaygroundValues {
  const { defaultProps } = heroSection

  return {
    eyebrow: defaultProps.eyebrow ?? '',
    title: defaultProps.title,
    description: defaultProps.description,
    primaryCta: defaultProps.primaryCta
      ? ctaDefaults(defaultProps.primaryCta.label, defaultProps.primaryCta.href)
      : { enabled: false, label: '', href: '#' },
    secondaryCta: defaultProps.secondaryCta
      ? ctaDefaults(defaultProps.secondaryCta.label, defaultProps.secondaryCta.href)
      : { enabled: false, label: '', href: '#' },
  }
}
