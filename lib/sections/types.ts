import type { ComponentType } from 'react'

export type TextField = {
  type: 'text' | 'textarea'
  key: string
  label: string
  placeholder?: string
}

export type CtaField = {
  type: 'cta'
  key: string
  label: string
}

export type PropField = TextField | CtaField

export type CtaValue = {
  enabled: boolean
  label: string
  href: string
}

export type PlaygroundValues = Record<string, string | CtaValue>

export type PropDoc = {
  name: string
  type: string
  required?: boolean
  description: string
  defaultValue?: string
}

export interface SectionDefinition<TProps extends object> {
  slug: string
  name: string
  description: string
  usage?: string
  component: ComponentType<TProps>
  defaultProps: TProps
  fields: PropField[]
  propDocs: PropDoc[]
  buildProps: (values: PlaygroundValues) => TProps
  buildCode: (values: PlaygroundValues) => string
}
