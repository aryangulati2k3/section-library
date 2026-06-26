import Link from 'next/link'

import { sections } from '@/lib/sections'

export default function Home() {
  return (
    <main>
      <section className="border-b border-zinc-200 bg-white px-6 py-20 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Open source
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Copy-paste sections for Next.js
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Browse ready-made page sections, tweak props in a live playground, and drop them into
            your own app.
          </p>
        </div>
      </section>

      <section id="sections" className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Sections</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Open any section to preview it and edit props in real time.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <li key={section.slug}>
                <Link
                  href={`/sections/${section.slug}`}
                  className="group block h-full rounded-xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
                >
                  <h3 className="text-lg font-medium text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">
                    {section.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {section.description}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    Open playground →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
