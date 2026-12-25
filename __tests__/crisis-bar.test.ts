/** @jest-environment node */
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'

// The Veterans Crisis Line must stay at the top of every page of this site.
const root = join(process.cwd(), 'public')
const pages = readdirSync(root, { recursive: true, encoding: 'utf8' })
  .filter((f) => f.endsWith('.html'))
  .map((f) => ({ f, html: readFileSync(join(root, f), 'utf8') }))
  // Redirect stubs left by the copy tool show no page of their own.
  .filter(({ html }) => !/http-equiv=["']?refresh/i.test(html))

test('finds the site pages', () => {
  expect(pages.length).toBeGreaterThanOrEqual(16)
})

test.each(pages.map(({ f, html }) => [f, html]))('%s opens with the crisis bar', (f, html) => {
  expect(html.match(/id="crisis-bar"/g)).toHaveLength(1)
  const body = html.slice(html.indexOf('<body'))
  const hrefs = [...body.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].slice(0, 4).map((m) => m[1])
  const up = '../'.repeat(f.split(/[\\/]/).length - 1) || './'
  expect(hrefs).toEqual([
    'tel:988',
    'sms:838255',
    'https://www.veteranscrisisline.net/get-help-now/chat/',
    `${up}pathfinders-2/index.html`,
  ])
  expect(html).toContain(`href="${up}_ffc-assets/crisis-bar.css"`)
})
