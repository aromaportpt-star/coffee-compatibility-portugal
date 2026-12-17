import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { coffee } from '../calculators/coffee.mjs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const locales = [['pt-PT', 'README.md'], ['en', 'README.en.md']]
const guides = lang => readdirSync(new URL('guides/' + lang + '/', root))
  .filter(name => name.endsWith('.md')).sort()
const targets = markdown => [...markdown.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1])

test('Both indexes cover the same guides and each guide links to its translation', () => {
  assert.deepEqual(guides('pt-PT'), guides('en'))
  for (const [lang, index] of locales) {
    const other = lang === 'en' ? 'pt-PT' : 'en'
    const entries = targets(read(index))
    for (const name of guides(lang)) {
      const file = 'guides/' + lang + '/' + name
      assert.equal(entries.filter(link => link === file).length, 1, file)
      const links = targets(read(file))
      assert.ok(links.includes('../../' + index), file)
      assert.ok(links.includes('../' + other + '/' + name), file)
    }
  }
})

test('Local links resolve and shop links follow the language of each guide', () => {
  const files = ['CHANGELOG.md', 'SOURCES.md']
  for (const [lang, index] of locales) {
    files.push(index, ...guides(lang).map(name => 'guides/' + lang + '/' + name))
  }
  for (const file of files) {
    for (const link of targets(read(file))) {
      const url = new URL(link, new URL(file, root))
      if (url.protocol === 'file:') {
        assert.ok(url.href.startsWith(root.href) && existsSync(url), file + ' → ' + link)
      } else if (url.hostname === 'aromaport.pt' && file.startsWith('guides/')) {
        assert.equal(url.pathname.startsWith('/en/'), file.startsWith('guides/en/'), file + ' → ' + link)
      }
    }
  }
})

test('Household quantities for 30 days', () => {
  for (const [daily, dose, grams] of [[1,8,240], [2,8,480], [4,8,960], [1,15,450]]) {
    assert.equal(coffee(1,daily,30,dose,0,250,0).needed, grams)
  }
})

test('Home cost tables use whole packs and round only after calculating 60 servings', () => {
  // Pack content in grams or units, amount per serving, dated retail price
  const inputs = [[250,8,8.12], [18,1,7.90], [100,1,26.80], [10,1,4.23]]
  for (const [lang] of locales) {
    const rows = read('guides/' + lang + '/home-coffee-cost.md').split('\n')
      .filter(line => line.startsWith('| ['))
    assert.equal(rows.length, inputs.length)
    const money = n => lang === 'en' ? '€' + n.toFixed(2) : n.toFixed(2).replace('.', ',') + ' €'
    inputs.forEach(([size, dose, price], i) => {
      const result = coffee(1,2,30,dose,0,size,price)
      const [pack, cup, total, spend, rest] = rows[i].split('|').slice(1,6).map(s => s.trim())
      assert.ok(pack.endsWith(money(price)))
      assert.equal(cup, money(result.perCup))
      assert.equal(total, money(result.perCup * result.servings))
      assert.equal(spend, result.packs + ' × ' + money(price) + ' = ' + money(result.spend))
      assert.equal(parseInt(rest, 10), result.packs * size - result.needed)
    })
  }
})
