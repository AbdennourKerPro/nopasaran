import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { readdirSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const pages = readdirSync('dist', { recursive: true })
  .filter((x) => x.endsWith('index.html'))
  .map((x) => '/' + x.slice(0, -10))
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
try {
  const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  const base = 'https://test.invalid'
  const briefs = new Set()
  const passages = new Map()
  const failures = new Set()
  page.on('pageerror', (err) => failures.add(err.message))
  await ctx.route('**/*', (route) => {
    const url = new URL(route.request().url())
    const path = 'dist' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '')
    if (url.origin !== base || !existsSync(path)) {
      failures.add(url.href)
      return route.abort()
    }
    return route.fulfill({ path })
  })
  for (const width of [1360, 1024, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of pages) {
      await page.goto(base + path)
      await page.evaluate(() => document.fonts.ready)
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
        failures.add(width + path)
      if (path === '/lexique/') {
        const rows = page.locator('.dictionary article')
        assert.equal(await rows.count(), 128)
        assert.equal(await rows.evaluateAll((items) => new Set(items.map((item) => item.id)).size), 128)
        assert.equal(
          await page.locator('.dictionary article:not(:has(li a[href^="/faits/"]))').count(),
          0,
        )
        if (process.env.SHOTS) await page.screenshot({ path: '/tmp/lex-' + width + '.png' })
        if (await page.locator('#menu').isVisible()) await page.click('#menu')
        await page.locator('nav summary').filter({ hasText: 'Dossiers' }).click()
        assert.ok(await page.locator('nav a[href="/elus/"]').isVisible())
        if (process.env.SHOTS) await page.screenshot({ path: '/tmp/menu-' + width + '.png' })
        await page.keyboard.press('Escape')
        assert.ok(await page.locator('nav a[href="/elus/"]').isHidden())
        await page.keyboard.press('Escape')
        await page.fill('#definition-search', 'etat de droit')
        assert.equal(await page.locator('.dictionary article:visible').count(), 1)
        await page.fill('#definition-search', 'binationaux')
        assert.ok(await page.locator('#binational').isVisible())
        await page.fill('#definition-search', 'zzzzzz')
        assert.ok(await page.locator('#empty').isVisible())
        await page.click('[aria-label="Lettre A"]')
        assert.ok(await page.locator('#amendement').isVisible())
        assert.ok(await page.locator('#binational').isHidden())
        await page.click('#reset')
        assert.equal(await page.locator('.dictionary article:visible').count(), 128)
      }
      if (width === 1360) {
        for (const a of await page
          .locator('a')
          .evaluateAll((as) => as.map((a) => a.pathname).filter((x) => x)))
          if (!pages.includes(a) && (await page.locator('a[href="' + a + '"]').count())) failures.add(a)
        if (
          [
            '/',
            '/faits/logement/',
            '/sources/',
            '/votes/',
            '/lectures/',
            '/lexique/',
            '/faits/fascisme/',
            '/programme/',
            '/marine-le-pen/',
            '/faits/marine-fournee/',
            '/faits/mayotte/',
            '/recherche/',
            '/elus/',
            '/synthese/',
            '/racisme-antisemitisme/',
            '/faits/cadres-rn/',
            '/faits/facebook-rn/',
          ].includes(path)
        ) {
          const { violations } = await new AxeBuilder({ page }).analyze()
          for (const v of violations) failures.add(v.id + ' ' + v.nodes[0].target)
        }
      }
      if (process.env.SHOTS && path === '/faits/emploi/')
        await page.screenshot({ path: '/tmp/np' + width + 'guide.png' })
      if (path.startsWith('/faits/')) {
        assert.equal(await page.locator('.reflection').count(), 1, path)
        if (width === 1360) {
          const brief = await page.locator('.brief p').innerText()
          assert.ok(brief && !briefs.has(brief), path)
          briefs.add(brief)
          if (!(await page.locator('.detail .terme').count())) failures.add('Lexique ' + path)
          const quote = page.locator('#citation blockquote')
          const passage = (await quote.innerText()).replace(/\s+/g, ' ').trim()
          assert.ok(passage, path)
          assert.ok(!passages.has(passage), `Citation répétée sur ${path} et ${passages.get(passage)}`)
          passages.set(passage, path)
          assert.equal(
            await quote.getAttribute('cite'),
            await page.locator('#citation figcaption a').getAttribute('href'),
            path,
          )
          assert.ok(await page.locator('#citation > p').innerText(), path)
        }
        const evidence = page.locator('#partie-1 .evidence')
        const url = await evidence.getAttribute('href')
        assert.ok(
          (
            await page.locator('aside a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
          ).includes(url),
          path,
        )
        if (process.env.SHOTS && path === '/faits/facebook-rn/')
          await page.screenshot({ path: '/tmp/np-fb-' + width + '.png' })
      }
      if (process.env.SHOTS && width === 1360 && path === '/racisme-antisemitisme/')
        await page.screenshot({ path: '/tmp/np-enquetes.png' })
      if (process.env.SHOTS && ['/', '/faits/logement/'].includes(path))
        await page.screenshot({
          path: '/tmp/np' + width + (path === '/' ? 'home' : 'fact') + '.png',
          fullPage: true,
        })
    }
  }
  await page.goto(base + '/')
  await page.goto(base + '/faits/fournas/')
  await page
    .getByRole('button', { name: 'censure avec exclusion temporaire — définition' })
    .click({ timeout: 3000 })
  assert.match(await page.locator('#explication').innerText(), /disciplinaire/)
  await page.keyboard.press('Escape')
  for (const [id, word] of [
    ['gollnisch', 'Cour de cassation'],
    ['emploi', 'priorité nationale'],
    ['mayotte', 'droit du sol'],
  ]) {
    await page.goto(base + '/faits/' + id + '/')
    const before = page.url()
    const term = page.locator('.brief .terme').filter({ hasText: word }).first()
    await term.click({ timeout: 3000 })
    const dialog = page.getByRole('dialog')
    assert.ok(await dialog.isVisible())
    assert.equal((await dialog.locator('h2').innerText()).toLowerCase(), word.toLowerCase())
    assert.ok(await dialog.locator('p').innerText())
    if (process.env.SHOTS) await page.screenshot({ path: '/tmp/definition-' + id + '.png' })
    await page.keyboard.press('Escape')
    assert.ok(await term.evaluate((el) => document.activeElement === el))
    await page.keyboard.press('Enter')
    await dialog.getByText('Fermer').click()
    assert.equal(page.url(), before)
    assert.ok(await dialog.isHidden())
  }
  await page.goto(base + '/')
  await page.goto(base + '/faits/emploi/')
  await page.locator('.brief .terme').filter({ hasText: 'priorité nationale' }).first().click()
  await page.click('#exemples')
  assert.equal(page.url(), base + '/lexique/#priorite-nationale')
  await page.waitForFunction(
    () => document.querySelector('#priorite-nationale h2')?.getBoundingClientRect().top < innerHeight,
  )
  assert.ok(
    await page.evaluate(
      () =>
        document.querySelector('#priorite-nationale h2').getBoundingClientRect().top >=
        document.querySelector('#definition-search').getBoundingClientRect().bottom,
    ),
  )
  await page.click('#priorite-nationale a[href="/faits/hlm/"]')
  assert.equal(page.url(), base + '/faits/hlm/')
  await page.goto(base + '/')
  for (const section of await page.locator('#chapitres details').all()) {
    await section.locator('summary').click()
    assert.ok(await section.locator('a').first().isVisible())
  }
  const itinerary = await page.locator('#parcours li a').evaluateAll((as) => as.map((a) => a.href))
  await page.click('.intro .cta')
  for (let i = 1; i <= 6; i++) {
    assert.match(await page.locator('.progress').innerText(), new RegExp(i + ' sur 6'))
    assert.equal(page.url(), itinerary[i - 1])
    assert.ok(await page.locator('.brief p').innerText())
    assert.equal(
      await page.locator('.advance').getAttribute('href'),
      await page.locator('.continue').getAttribute('href'),
    )
    await page.click(i % 2 ? '.advance' : '.continue')
  }
  assert.equal(page.url(), base + '/synthese/')
  await page.goto(base + '/programme/')
  assert.equal(await page.locator('.entry').count(), 11)
  await page.getByRole('button', { name: 'Emploi', exact: true }).click()
  assert.equal(await page.locator('.entry:visible').count(), 2)
  await page.fill('input', '1932')
  assert.equal(await page.locator('.entry:visible').count(), 1)
  await page.click('.entry:visible')
  await page.goBack()
  assert.equal(await page.inputValue('#query'), '1932')
  assert.equal(await page.locator('.entry:visible').count(), 1)
  await page.click('.dossier')
  assert.equal(page.url(), base + '/marine-le-pen/#textes')
  assert.equal(await page.locator('#scrutins a[href*="#v"]').count(), 21)
  await page.click('a[href$="#v17_697"]')
  assert.equal(await page.locator('table:target .personal').innerText(), 'Marine Le Pen · pour')
  await page.goto(base + '/faits/octobre-1961/')
  assert.match(await page.locator('.personal').innerText(), /aucun vote enregistré/)
  await page.goto(base + '/votes/')
  assert.equal(await page.locator('.tally').count(), 21)
  await page.getByRole('button', { name: 'Droits sociaux' }).click()
  assert.equal(await page.locator('.entry:visible').count(), 2)
  await page.fill('input', '3213')
  await page.click('.entry:visible')
  assert.equal(await page.locator('#scrutins table').count(), 3)
  assert.deepEqual(
    await page.locator('#scrutins table:last-of-type tbody tr:first-child td').allTextContents(),
    ['88', '0', '0'],
  )
  await page.goto(base + '/racisme-antisemitisme/')
  for (const button of await page.locator('[data-topic]').all()) {
    await button.click()
    assert.ok((await page.locator('.entry:visible').count()) > 0)
  }
  await page.getByRole('button', { name: 'Facebook', exact: true }).click()
  await page.fill('input', 'magnier')
  assert.equal(await page.locator('.entry:visible').count(), 1)
  await page.click('.entry:visible')
  assert.equal(page.url(), base + '/faits/administrateurs-facebook/')
  await page.goto(base + '/')
  await page.click('#menu')
  await page.locator('nav summary').filter({ hasText: 'Dossiers' }).click()
  await page.click('nav a[href="/elus/"]')
  await page.fill('input', 'fournas gironde')
  assert.equal(await page.locator('.entry:visible').count(), 1)
  await page.click('.entry:visible')
  await page.click('.block button[data-copy] >> nth=0')
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    base + '/faits/fournas/#partie-1',
  )
  console.log(pages.length, 'pages, 6 widths', [...failures])
  assert.equal(failures.size, 0)
} finally {
  await browser.close()
}
