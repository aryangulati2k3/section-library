import { createHighlighter, type Highlighter } from 'shiki'

const THEME = 'github-dark'

let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [THEME],
      langs: ['tsx', 'typescript', 'javascript', 'jsx'],
    })
  }

  return highlighterPromise
}

export async function highlightCode(code: string, language = 'tsx') {
  const highlighter = await getHighlighter()
  const lang = highlighter.getLoadedLanguages().includes(language) ? language : 'tsx'

  return highlighter.codeToHtml(code, {
    lang,
    theme: THEME,
  })
}
