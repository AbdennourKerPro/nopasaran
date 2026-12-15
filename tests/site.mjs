import { lexique, sensConfirme } from '../src/data/lexique.ts'
import { exemples } from '../src/data/exemples.ts'
import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
assert.deepEqual(Object.keys(exemples).sort(), lexique.map(([names]) => names.split('|')[0]).sort())
assert.ok(!lexique.some(([names]) => /candidature/i.test(names)))
for (const [mot, texte, attendu] of [
  ['faire appel', 'Il peut faire appel à un avocat.', false],
  ['faire appel', 'Son avocat annonce vouloir faire appel.', true],
  ['censure', 'Une censure de la presse', false],
  ['censure', 'Le Conseil constitutionnel censure cet article.', true],
  ['constitution', 'La constitution du dossier', false],
  ['première lecture', 'Une première lecture du site', false],
  ['première lecture', 'Texte adopté en première lecture', true],
  ['expulsion', 'Une expulsion locative', false],
  ['parquet', 'Le parquet de la salle', false],
  ['recours', 'Le recours aux tests', false],
])
  assert.equal(sensConfirme(mot, texte, texte.indexOf(mot)), attendu, texte)
const normalizeTerm = (word) => word.toLowerCase().replaceAll("'", '’').replace(/\s+/gu, ' ')
const definitions = new Map(
  lexique.flatMap(([names], id) => names.split('|').map((name) => [normalizeTerm(name), id])),
)
const pages = readdirSync('dist', { recursive: true })
  .filter((x) => x.endsWith('index.html'))
  .map((x) => '/' + x.slice(0, -10))
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'], channel: process.env.CHROME_CHANNEL || 'chrome' })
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
    // Chrome doit pouvoir avancer jusqu'à la fin des deux extraits.
    const range = route.request().headers().range?.match(/^bytes=(\d+)-(\d*)$/)
    if (path.endsWith('.mp4') && range) {
      const file = readFileSync(path)
      const start = Number(range[1])
      const end = range[2] ? Math.min(Number(range[2]), file.length - 1) : file.length - 1
      return route.fulfill({
        status: 206,
        contentType: 'video/mp4',
        headers: { 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${file.length}` },
        body: file.subarray(start, end + 1),
      })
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
        assert.equal(await rows.count(), lexique.length)
        assert.equal(
          await rows.evaluateAll((items) => new Set(items.map((item) => item.id)).size),
          lexique.length,
        )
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
        await page.fill('#definition-search', 'candidature')
        assert.ok(await page.locator('#empty').isVisible())
        await page.click('[aria-label="Lettre A"]')
        assert.ok(await page.locator('#amendement').isVisible())
        assert.ok(await page.locator('#binational').isHidden())
        await page.click('#reset')
        assert.equal(await page.locator('.dictionary article:visible').count(), lexique.length)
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
          const terms = await page.locator('.detail .terme').allTextContents()
          const ids = terms.map((word) => definitions.get(normalizeTerm(word)))
          assert.ok(!ids.includes(undefined), path)
          assert.equal(new Set(ids).size, terms.length, 'Définition répétée sur ' + path)
          assert.ok(!terms.some((word) => /^candidatures?$/i.test(word)), path)
          assert.equal(await page.locator('.hint:visible').count(), terms.length ? 1 : 0, path)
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
  await page.addInitScript(() => {
    if (innerWidth !== 375 || location.pathname !== '/') return
    let blocked = true
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      if (!this.muted && blocked) {
        blocked = false
        return Promise.reject(new DOMException('Autoplay', 'NotAllowedError'))
      }
      return play.call(this)
    }
  })
  for (const width of [1250, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto(base + '/')
    const strip = page.locator('#videos')
    await strip.scrollIntoViewIfNeeded()
    const playing = (id, muted = false) => page.waitForFunction(({ id, muted }) => {
      const v = document.querySelector('#videos article:not([inert]) video')
      return v && v.src.endsWith(id + '.mp4') && v.muted === muted && !v.paused && v.currentTime > 0
    }, { id, muted }, { timeout: 6000 })
    await playing('preference', width === 375)
    if (width === 375) await strip.getByRole('button', { name: 'Activer le son' }).click()
    await playing('preference')
    if (process.env.SHOTS) await strip.screenshot({path: '/tmp/films-' + width + '.png'})
    for (const next of ['defense', 'logement', 'preference']) {
      await strip.locator('article:not([inert]) video').evaluate(v => v.currentTime = v.duration - 0.3)
      await playing(next)
      const active = strip.locator('article:not([inert]) video')
      const ratio = await active.evaluate(v => v.offsetWidth / v.offsetHeight)
      assert.ok(Math.abs(ratio - (next === 'preference' ? 9/16 : 16/9)) < 0.01)
      assert.match(await strip.locator('.switch span').innerText(), /0[1-3] \/ 03/)
    }
    await strip.getByRole('button', { name: 'Couper le son' }).click()
    await strip.getByRole('button', { name: 'Vidéo suivante' }).click()
    await playing('defense', true)
    await strip.getByRole('button', { name: 'Activer le son' }).click()
    await strip.getByRole('button', { name: 'Vidéo précédente' }).click()
    await playing('preference')
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForFunction(() => [...document.querySelectorAll('video')].every(v => v.paused))
    await strip.scrollIntoViewIfNeeded()
    await playing('preference')
  }
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto(base + '/faits/emploi/')
  assert.equal(await page.locator('#partie-1 h2 .terme').count(), 0)
  await page.goto(base + '/methode/')
  assert.equal(await page.locator('p .terme').filter({ hasText: 'première lecture' }).count(), 1)
  await page.goto(base + '/synthese/')
  assert.equal(
    await page.locator('p .terme').filter({ hasText: 'censure avec exclusion temporaire' }).count(),
    1,
  )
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
