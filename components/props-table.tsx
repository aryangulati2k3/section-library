import type { PropDoc } from '@/lib/sections'

type PropsTableProps = {
  props: PropDoc[]
}

export function PropsTable({ props }: PropsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-xl text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
          <tr>
            <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Prop</th>
            <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Type</th>
            <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Default</th>
            <th className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
          {props.map((prop) => (
            <tr key={prop.name}>
              <td className="px-4 py-3 align-top">
                <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                  {prop.name}
                  {prop.required ? '' : '?'}
                </code>
              </td>
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-xs text-zinc-600 dark:text-zinc-400">{prop.type}</code>
              </td>
              <td className="px-4 py-3 align-top text-zinc-600 dark:text-zinc-400">
                {prop.defaultValue ? (
                  <code className="font-mono text-xs">{prop.defaultValue}</code>
                ) : (
                  <span>—</span>
                )}
              </td>
              <td className="px-4 py-3 align-top text-zinc-600 dark:text-zinc-400">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
