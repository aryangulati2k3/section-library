import { Breadcrumbs } from '@/components/breadcrumbs'
import { CodeBlock } from '@/components/code-block'
import { PropsTable } from '@/components/props-table'
import type { PropDoc } from '@/lib/sections'

type SectionTemplateProps = {
  title: string
  description: string
  code: string
  propDocs: PropDoc[]
  preview: React.ReactNode
}

export function SectionTemplate({
  title,
  description,
  code,
  propDocs,
  preview,
}: SectionTemplateProps) {
  return (
    <div className="flex flex-col">
      <div className="border-b border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Sections', href: '/#sections' },
              { label: title },
            ]}
          />
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {title}
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
        {preview}
      </div>

      <div className="border-b border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-zinc-50">
            Code
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Copy this into your Next.js app. Props update live as you edit them in the sidebar.
          </p>
          <div className="mt-4">
            <CodeBlock code={code} />
          </div>
        </div>
      </div>

      <div className="bg-white px-6 py-10 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-zinc-50">
            Props
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Available props for this section component.
          </p>
          <div className="mt-4">
            <PropsTable props={propDocs} />
          </div>
        </div>
      </div>
    </div>
  )
}
