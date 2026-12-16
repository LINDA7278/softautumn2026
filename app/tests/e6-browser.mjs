import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const root = 'http://127.0.0.1:4173/'
const base = root + 'listing/'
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
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('starred-gigs') || '[]').includes('g1'))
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
  mode = 'normal'
  await page.goto(base + '#/item/missing')
  await page.getByRole('alert').filter({ hasText: '404 — Gig not found.' }).waitFor()

  // Test the retained campaign and original HTML pages in the deployed folder layout.
  await page.route('https://vectorsigma.org/briefer/api/v1/promo**', route =>
    response(route, 200, { id: 'test-campaign', title: 'Test campaign', text: 'Festival campaign', code: 'TEST-2027' }))
  await page.route('https://vectorsigma.org/briefer/api/v1/customer**', route =>
    response(route, 200, { company: 'Pohjanpiha Festival', type: 'Summer festival', town: 'Alavus',
      address: 'Festival address', contact: 'Festival contact', dates: ['2027-07-16', '2027-07-17'] }))
  await page.goto(root)
  await page.getByRole('heading', { name: 'Test campaign' }).waitFor()
  await page.getByRole('button', { name: 'Show campaign code' }).click()
  await page.getByText('TEST-2027', { exact: true }).waitFor()
  await page.reload()
  await page.getByText('TEST-2027', { exact: true }).waitFor()
  await page.getByRole('link', { name: 'Programme', exact: true }).click()
  await page.waitForURL(base + '**')
  await count(5)
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await page.locator('#customer-details').getByText(/Festival address/).waitFor()
  await page.getByRole('link', { name: 'Contact', exact: true }).click()
  await page.getByRole('button', { name: 'Prepare question' }).click()
  await page.locator('#name-error').filter({ hasText: 'Please enter your name.' }).waitFor()
  await page.locator('#name').fill('Test Customer')
  await page.locator('#email').fill('not-an-email')
  await page.locator('#question').fill('Where is accessible parking?')
  await page.getByRole('button', { name: 'Prepare question' }).click()
  await page.locator('#email-error').filter({ hasText: 'Please enter a valid email address' }).waitFor()
  await page.locator('#email').fill('test@example.com')
  await page.getByRole('button', { name: 'Prepare question' }).click()
  await page.locator('#message').filter({ hasText: 'no message was sent to the festival' }).waitFor()
  assert.equal(await page.locator('#name').inputValue(), '')
  assert.equal(await page.evaluate(() => localStorage.getItem('pohjanpiha-contact-draft')), null)
  assert.equal(new URL(page.url()).search, '')

  // Ticket links and fallback from all programme entry points.
  for (const url of [root, base, root + 'listing.html']) {
    await page.goto(url)
    await page.getByRole('link', { name: 'Ticket prices and availability' }).click()
    await page.waitForURL('**/about.html#tickets')
    await page.locator('#ticket-info').filter({ hasText: 'No verified ticket seller' }).waitFor()
  }
  await page.unroute('https://vectorsigma.org/briefer/api/v1/customer**')
  await page.route('https://vectorsigma.org/briefer/api/v1/customer**', route =>
    response(route, 200, { company: 'Pohjanpiha Festival', tickets: 'https://tickets.test/festival' }))
  await page.reload()
  const ticket = page.getByRole('link', { name: 'Visit ticket partner — check prices and availability' })
  await ticket.waitFor()
  assert.equal(await ticket.getAttribute('href'), 'https://tickets.test/festival')

  // Navigation stays below the title and fits at all tested widths.
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    for (const url of [root, root + 'about.html', root + 'contact.html', root + 'listing.html', base]) {
      await page.goto(url)
      await page.locator('header nav').waitFor()
      const layout = await page.evaluate(() => {
        const h = document.querySelector('header h1').getBoundingClientRect()
        const n = document.querySelector('header nav').getBoundingClientRect()
        return { below: n.top >= h.bottom - 1, fits: document.documentElement.scrollWidth <= innerWidth }
      })
      assert.ok(layout.below, 'navigation must stay below title: ' + url)
      assert.ok(layout.fits, 'no horizontal overflow: ' + url + ' at ' + width)
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(root + 'listing.html')
  await count(5)
  for (let n = 10; n <= 30; n += 5) {
    await page.getByRole('button', { name: 'Show more' }).click()
    await count(n)
  }
  console.log('PASS: paging, filters, stars, cache, routes, empty, loading, 429, 500, campaign, navigation, customer data, contact validation, ticket links, contact clarity, responsive navigation and legacy paging.')
} finally {
  await browser.close()
}
