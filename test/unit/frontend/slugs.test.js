import assert from 'node:assert/strict'
import { test } from 'node:test'
import { routes } from '../../../src/app/router/routes.js'
import { articles } from '../../../src/domains/blog/data/articles.js'
import { doctors } from '../../../src/domains/doctors/data/doctors.js'
import { services } from '../../../src/domains/services/data/services.js'

test('cada entidade tem um slug único, válido e uma rota canônica', () => {
  const slugs = new Set()
  const paths = new Map(routes.map(route => [route.path, route]))
  for (const [catalog, prefix, legacy] of [
    [articles, 'blog', 'blog'],
    [doctors, 'medicos', 'doctors'],
    [services, 'servicos', 'services'],
  ]) {
    for (const { id, slug } of catalog) {
      assert.equal(typeof slug, 'string', prefix + '/' + id)
      assert.match(slug, /^(?=.*[a-z])[a-z0-9]+(?:-[a-z0-9]+)*$/)
      assert.ok(!slugs.has(slug), 'Slug duplicado: ' + slug)
      slugs.add(slug)
      const route = paths.get('/' + prefix + '/detalhes/' + slug)
      assert.equal(route?.props.slug, slug)
      assert.ok(route.alias.includes('/' + legacy + '/details/' + id))
      if (id !== slug) assert.ok(route.alias.includes('/' + prefix + '/detalhes/' + id))
    }
  }
  const addresses = routes.flatMap(({ path, alias = [] }) => [path, ...alias])
  assert.equal(new Set(addresses).size, addresses.length)
})
