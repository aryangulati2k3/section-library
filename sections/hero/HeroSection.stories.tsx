import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { HeroSection } from './HeroSection'

const meta = {
  component: HeroSection,
  tags: ['ai-generated'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof HeroSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    eyebrow: 'Section Library',
    title: 'Build pages from reusable sections',
    description:
      'Compose marketing and product pages with isolated, Storybook-documented sections.',
    primaryCta: { label: 'Browse sections', href: '#' },
    secondaryCta: { label: 'View in Storybook', href: 'http://localhost:6006' },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', {
        level: 1,
        name: 'Build pages from reusable sections',
      }),
    ).toBeInTheDocument()
  },
}

export const Minimal: Story = {
  args: {
    title: 'A focused headline',
    description: 'Sections can be as simple or as rich as you need.',
  },
}

export const PrimaryCtaOnly: Story = {
  args: {
    title: 'Start building',
    description: 'One clear call to action keeps the section focused.',
    primaryCta: { label: 'Get started', href: '/start' },
  },
}

export const SecondaryCtaOnly: Story = {
  args: {
    eyebrow: 'Learn more',
    title: 'Explore the library',
    description: 'Browse documented sections before composing a page.',
    secondaryCta: { label: 'Read docs', href: '/docs' },
  },
}

export const CssCheck: Story = {
  args: {
    title: 'Css check',
    description: 'Verify global styles loaded in Storybook preview.',
    primaryCta: { label: 'Submit', href: '#' },
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /submit/i })
    // Primary CTA uses bg-zinc-900 — fails if Tailwind / global CSS did not load.
    await expect(getComputedStyle(link).backgroundColor).toBe(
      'oklch(0.21 0.006 285.885)',
    )
  },
}
