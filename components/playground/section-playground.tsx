'use client'

import { useMemo, useState } from 'react'

import { PropControls } from '@/components/playground/prop-controls'
import { SectionTemplate } from '@/components/section-template'
import {
  getDefaultPlaygroundValues,
  getSection,
  type PlaygroundValues,
} from '@/lib/sections'

type SectionPlaygroundProps = {
  slug: string
}

export function SectionPlayground({ slug }: SectionPlaygroundProps) {
  const section = getSection(slug)
  const initialValues = useMemo(() => getDefaultPlaygroundValues(slug) ?? {}, [slug])
  const [values, setValues] = useState<PlaygroundValues>(initialValues)

  if (!section) return null

  const Component = section.component
  const props = section.buildProps(values)

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col lg:flex-row">
      <div className="flex-1">
        <SectionTemplate
          title={section.name}
          description={section.description}
          code={section.buildCode(values)}
          propDocs={section.propDocs}
          preview={<Component {...props} />}
        />
      </div>

      <aside className="w-full shrink-0 bg-white lg:w-96 lg:border-l lg:border-zinc-200 dark:bg-zinc-950 dark:lg:border-zinc-800">
        <PropControls
          fields={section.fields}
          values={values}
          onChange={setValues}
          onReset={() => setValues(initialValues)}
        />
      </aside>
    </div>
  )
}
