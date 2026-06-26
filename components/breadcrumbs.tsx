import Link from 'next/link'

export type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden>/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="transition hover:text-zinc-900 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-zinc-900 dark:text-zinc-50">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
