import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = 'http://127.0.0.1:4173/'
for (let i = 0; i < 50; i++) {
  try {
    if ((await fetch(base)).ok) break
  } catch {}
  await new Promise(resolve => setTimeout(resolve, 200))
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
const items = Array.from({ length: 30 }, (_, i) => ({
  id: 'g' + (i + 1), artist: 'Artist ' + (i + 1),
  stage: ['Pihalava', 'Rantalava', 'Navetta'][i % 3],
  day: '2027-07-16', start: '13:00', length_min: 60,
  genre: 'Pop', image: null, members: ['Member A'],
}))
let mode = 'normal'
let requests = []
const response = (route, status, data, headers = {}) => route.fulfill({
  status, contentType: 'application/json',
  headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'Retry-After', ...headers },
  body: JSON.stringify(data),
})
await page.route('https://vectorsigma.org/briefer/api/v1/items**', async route => {
  const url = new URL(route.request().url())
  assert.equal(url.searchParams.get('customer'), '3')
  requests.push({ path: url.pathname, cursor: url.searchParams.get('cursor'), time: Date.now() })
  if (mode === '429') return response(route, 429, {}, { 'Retry-After': '1' })
  if (mode === '500') return response(route, 500, {})
  if (url.pathname !== '/briefer/api/v1/items') {
    const item = items.find(g => g.id === url.pathname.split('/').pop())
    return response(route, item ? 200 : 404, item ?? {})
  }
  if (mode === 'empty') return response(route, 200, { kind: 'gigs', total: 0, items: [], next: null })
  if (mode === 'slow') await new Promise(resolve => setTimeout(resolve, 800))
  const offset = Number(url.searchParams.get('cursor') ?? 0)
  return response(route, 200, { kind: 'gigs', total: 30, items: items.slice(offset, offset + 5), next: offset + 5 < 30 ? String(offset + 5) : null })
})
async function count(n) {
  await page.waitForFunction(expected => document.querySelectorAll('#programme-list .gig-card').length === expected, n)
}
async function status(text) {
  await page.locator('#programme-status').filter({ hasText: text }).waitFor()
}
try {
  await page.goto(base)
  await count(5)
  for (let n = 10; n <= 30; n += 5) {
    await page.getByRole('button', { name: 'Show more' }).click()
    await count(n)
  }
  assert.equal(await page.getByRole('button', { name: 'Show more' }).count(), 0)
  assert.equal(requests.filter(r => r.cursor !== null).length, 5)
  await page.getByRole('button', { name: 'Navetta' }).click()
  await count(10)
  await page.getByRole('button', { name: 'All stages' }).click()
  await count(30)
  const before = requests.length
  await page.getByRole('link', { name: 'Artist 1', exact: true }).click()
  await page.getByRole('heading', { name: 'Artist 1', exact: true }).waitFor()
  await page.getByRole('link', { name: /Back to programme/ }).click()
  await count(30)
  assert.equal(requests.length, before, 'fresh list → detail → list should use cache')
  await page.getByRole('button', { name: 'Star Artist 1', exact: true }).click()
  await page.reload()
  await count(5)
  await page.getByRole('checkbox', { name: 'Show only starred gigs' }).check()
  await count(1)
  await page.goto(base + '#/item/g30')
  await page.getByRole('heading', { name: 'Artist 30', exact: true }).waitFor()
  await page.reload()
  await page.getByRole('heading', { name: 'Artist 30', exact: true }).waitFor()
  await page.goto(base + '#/invalid')
  await page.getByRole('heading', { name: /404/ }).waitFor()
  mode = 'empty'
  await page.goto(base)
  await page.reload()
  await status('No gigs available')
  mode = 'slow'
  await page.reload({ waitUntil: 'domcontentloaded' })
  await status('Loading programme')
  await count(5)
  mode = '429'
  requests = []
  await page.reload()
  await status('The server is busy')
  assert.equal(requests.length, 4)
  for (let i = 1; i < requests.length; i++) {
    assert.ok(requests[i].time - requests[i - 1].time >= 950, 'Retry-After must be respected')
  }
  mode = 'normal'
  await page.getByRole('button', { name: 'Try again' }).click()
  await count(5)
  mode = '500'
  requests = []
  await page.reload()
  await status('Unable to load the programme')
  assert.equal(requests.length, 4)
  console.log('PASS: paging, filters, stars, cache, routes, empty, loading, 429 and 500 recovery.')
} finally {
  await browser.close()
}
