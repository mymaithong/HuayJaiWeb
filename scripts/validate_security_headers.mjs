import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8'))
const globalHeaders = config.hosting?.headers?.find((entry) => entry.source === '**')?.headers ?? []
const values = new Map(globalHeaders.map(({ key, value }) => [key.toLowerCase(), value]))

for (const required of [
  'content-security-policy',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
  'cross-origin-resource-policy',
]) {
  assert(values.has(required), `Missing required Hosting header: ${required}`)
}

const csp = values.get('content-security-policy')
assert.match(csp, /default-src 'self'/)
assert.match(csp, /object-src 'none'/)
assert.match(csp, /frame-ancestors 'none'/)
assert.doesNotMatch(csp, /'unsafe-inline'|'unsafe-eval'|default-src \*/)
assert.equal(values.get('x-content-type-options'), 'nosniff')
assert.equal(values.get('x-frame-options'), 'DENY')

const indexCache = config.hosting.headers.find((entry) => entry.source === '/index.html')
assert(indexCache?.headers?.some(({ key, value }) => key === 'Cache-Control' && value === 'no-store'))
assert.equal(config.hosting.public, 'dist')
assert(config.hosting.rewrites.some(({ source, destination }) => source === '**' && destination === '/index.html'))

console.log('Firebase Hosting security header assertions passed')
