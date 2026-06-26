function escapeString(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

function formatPropValue(value: unknown, depth = 0): string {
  if (value === undefined) return 'undefined'

  if (typeof value === 'string') {
    if (value.includes('\n')) {
      return `{\`${value}\`}`
    }

    return `'${escapeString(value)}'`
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }

  if (value === null) return 'null'

  if (Array.isArray(value)) {
    if (value.length === 0) return '[]'

    const items = value.map((item) => formatPropValue(item, depth + 1))
    return `[${items.join(', ')}]`
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).filter(
      ([, entryValue]) => entryValue !== undefined,
    )

    if (entries.length === 0) return '{}'

    const indent = '  '.repeat(depth + 1)
    const closingIndent = '  '.repeat(depth)
    const lines = entries.map(
      ([key, entryValue]) => `${indent}${key}: ${formatPropValue(entryValue, depth + 1)},`,
    )

    return `{\n${lines.join('\n')}\n${closingIndent}}`
  }

  return JSON.stringify(value)
}

function formatPropLine(key: string, value: unknown) {
  if (typeof value === 'string' && !value.includes('\n')) {
    return `${key}="${escapeString(value)}"`
  }

  return `${key}={${formatPropValue(value)}}`
}

export function formatJsxUsage(
  componentName: string,
  importPath: string,
  props: object,
) {
  const propLines = Object.entries(props as Record<string, unknown>)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => formatPropLine(key, value))

  const propsBlock =
    propLines.length > 0 ? `\n${propLines.map((line) => `  ${line}`).join('\n')}\n` : ''

  return `import { ${componentName} } from '${importPath}'

export default function Page() {
  return (
    <${componentName}${propsBlock}/>
  )
}`
}
