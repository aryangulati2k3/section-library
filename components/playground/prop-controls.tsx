'use client'

import type { CtaValue, PlaygroundValues, PropField } from '@/lib/sections'

type PropControlsProps = {
  fields: PropField[]
  values: PlaygroundValues
  onChange: (values: PlaygroundValues) => void
  onReset: () => void
}

function updateValue(
  values: PlaygroundValues,
  key: string,
  value: string | CtaValue,
): PlaygroundValues {
  return { ...values, [key]: value }
}

export function PropControls({ fields, values, onChange, onReset }: PropControlsProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Props</h2>
        <p className="mt-1 text-sm text-zinc-500">Edit values to preview the section live.</p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
        {fields.map((field) => {
          if (field.type === 'cta') {
            const cta = (values[field.key] as CtaValue) ?? {
              enabled: false,
              label: '',
              href: '#',
            }

            return (
              <fieldset key={field.key} className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
                <legend className="px-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {field.label}
                </legend>
                <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={cta.enabled}
                    onChange={(event) =>
                      onChange(
                        updateValue(values, field.key, {
                          ...cta,
                          enabled: event.target.checked,
                        }),
                      )
                    }
                    className="rounded border-zinc-300"
                  />
                  Show {field.label.toLowerCase()}
                </label>
                {cta.enabled ? (
                  <div className="space-y-3">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                        Label
                      </span>
                      <input
                        type="text"
                        value={cta.label}
                        onChange={(event) =>
                          onChange(
                            updateValue(values, field.key, {
                              ...cta,
                              label: event.target.value,
                            }),
                          )
                        }
                        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                        Href
                      </span>
                      <input
                        type="text"
                        value={cta.href}
                        onChange={(event) =>
                          onChange(
                            updateValue(values, field.key, {
                              ...cta,
                              href: event.target.value,
                            }),
                          )
                        }
                        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                      />
                    </label>
                  </div>
                ) : null}
              </fieldset>
            )
          }

          const value = String(values[field.key] ?? '')

          return (
            <label key={field.key} className="block space-y-1.5">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {field.label}
              </span>
              {field.type === 'textarea' ? (
                <textarea
                  rows={4}
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    onChange(updateValue(values, field.key, event.target.value))
                  }
                  className="w-full resize-y rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                />
              ) : (
                <input
                  type="text"
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    onChange(updateValue(values, field.key, event.target.value))
                  }
                  className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                />
              )}
            </label>
          )
        })}
      </div>

      <div className="border-t border-zinc-200 px-5 py-4 dark:border-zinc-800">
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  )
}
