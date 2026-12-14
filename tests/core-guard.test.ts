import { expect, test } from 'vitest'

import gitignore from '../.gitignore?raw'
import indexHtml from '../index.html?raw'
import packageJson from '../package.json?raw'
import projectMd from '../PROJECT.md?raw'
import tsconfigJson from '../tsconfig.json?raw'
import viteConfig from '../vite.config.ts?raw'
import coreGuardTest from './core-guard.test.ts?raw'

const testSources = Object.fromEntries(
  Object.entries(
    import.meta.glob('../tests/**/*', {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>,
  ).map(([path, source]) => [`../tests/${path.replace(/^\.\//, '')}`, source]),
)

const coreSources = import.meta.glob('../src/core/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const sourceFiles = import.meta.glob('../src/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const artifactSources: Record<string, string> = {
  '../package.json': packageJson,
  '../tsconfig.json': tsconfigJson,
  '../vite.config.ts': viteConfig,
  '../index.html': indexHtml,
  '../.gitignore': gitignore,
  '../PROJECT.md': projectMd,
  '../tests/core-guard.test.ts': coreGuardTest,
  ...testSources,
  ...sourceFiles,
}

const forbiddenPatterns: ReadonlyArray<readonly [string, RegExp]> = [
  ['import statement', /\bimport\b/],
  ['require call', /\brequire\s*\(/],
  ['export-from clause', /export\s+(?:\*|\{[^}]*\})\s+from\b/],
  ['window', /\bwindow\b/],
  ['document', /\bdocument\b/],
  ['navigator', /\bnavigator\b/],
  ['globalThis', /\bglobalThis\b/],
  ['XMLHttpRequest', /\bXMLHttpRequest\b/],
  ['fetch', /\bfetch\b/],
  ['WebSocket', /\bWebSocket\b/],
  ['localStorage', /\blocalStorage\b/],
  ['sessionStorage', /\bsessionStorage\b/],
  ['indexedDB', /\bindexedDB\b/],
  ['Worker', /\bWorker\b/],
  ['Math.random', /\bMath\s*\.\s*random\b/],
  ['setTimeout', /\bsetTimeout\b/],
  ['setInterval', /\bsetInterval\b/],
  ['requestAnimationFrame', /\brequestAnimationFrame\b/],
]

function findViolations(source: string): string[] {
  return forbiddenPatterns
    .filter(([, pattern]) => pattern.test(source))
    .map(([name]) => name)
}

function firstNonAsciiIndex(source: string): number {
  for (let index = 0; index < source.length; index += 1) {
    if (source.charCodeAt(index) > 127) {
      return index
    }
  }
  return -1
}

test('NFR-001 src/core has no imports and no engine, DOM, storage or network API', () => {
  const samples = [
    'import "phaser";',
    'import "../main";',
    'export * from "../main";',
    'export { x } from "phaser";',
    'new XMLHttpRequest()',
    'navigator.userAgent',
    'const x = Math.random();',
  ]

  const undetected = samples.filter((sample) => findViolations(sample).length === 0)
  expect(undetected).toEqual([])

  const findings: string[] = []
  for (const [path, source] of Object.entries(coreSources)) {
    const violations = findViolations(source)
    if (violations.length > 0) {
      findings.push(`${path}: ${violations.join(', ')}`)
    }
  }
  expect(findings).toEqual([])
})

test('NFR-005 every contract text artifact is ASCII only', () => {
  const fixtures: ReadonlyArray<readonly [string, number]> = [
    ['plain ascii', -1],
    ['caf\u00e9', 3],
  ]
  for (const [fixture, expected] of fixtures) {
    expect(firstNonAsciiIndex(fixture)).toBe(expected)
  }

  const requiredSuffixes = [
    'package.json',
    'tsconfig.json',
    'vite.config.ts',
    'index.html',
    '.gitignore',
    'PROJECT.md',
    'src/main.ts',
    'src/core/index.ts',
    'tests/smoke.test.ts',
    'tests/core-guard.test.ts',
    'tests/dev-server.test.ts',
  ]
  const scannedPaths = Object.keys(artifactSources).map((path) => path.replace(/\\/g, '/'))
  const missing = requiredSuffixes.filter(
    (suffix) => !scannedPaths.some((path) => path.endsWith(suffix)),
  )
  expect(missing).toEqual([])

  const findings: string[] = []
  for (const [path, source] of Object.entries(artifactSources)) {
    const index = firstNonAsciiIndex(source)
    if (index !== -1) {
      findings.push(`${path} has a non-ASCII character at index ${index}`)
    }
  }
  expect(findings).toEqual([])
})
