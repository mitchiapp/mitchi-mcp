import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const json = (file) => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'))
const base = 'https://mcp.mitchi.app'
const manifest = json('server.json')
assert.equal(manifest.name, 'io.github.mitchiapp/mitchi')
assert.equal(manifest.repository.url, 'https://github.com/mitchiapp/mitchi-mcp')
assert.deepEqual(manifest.remotes, [{ type: 'streamable-http', url: base }])
assert.equal(manifest.packages, undefined)
assert.deepEqual(json('clients/mcp.json'), { mcpServers: { mitchi: { type: 'http', url: base } } })
const openclaw = json('clients/openclaw.json')
const allowed = ['get_workspace', 'list_channels', 'get_channel_capabilities', 'list_media', 'get_media',
  'create_draft', 'get_draft', 'validate_draft', 'submit_post', 'get_delivery', 'cancel_post']
assert.deepEqual(openclaw, { mcp: { servers: { mitchi: {
  url: base, transport: 'streamable-http', auth: 'oauth', enabled: true, toolFilter: { include: allowed },
} } } })
console.log('Verified remote server and credential-free client settings.')

async function request(path, init = {}) {
  return fetch(base + path, { ...init, signal: AbortSignal.timeout(20000), redirect: 'error' })
}
if (process.argv.includes('--live')) {
  const resource = await request('/.well-known/oauth-protected-resource')
  assert.equal(resource.status, 200)
  const meta = await resource.json()
  assert.equal(meta.resource, base + '/')
  assert.deepEqual(meta.authorization_servers, [base + '/'])
  const auth = await request('/.well-known/oauth-authorization-server')
  assert.equal(auth.status, 200)
  const server = await auth.json()
  assert.equal(server.issuer, base + '/')
  assert.equal(server.authorization_endpoint, base + '/authorize')
  assert.equal(server.token_endpoint, base + '/token')
  assert.equal(server.registration_endpoint, base + '/register')
  assert.ok(server.code_challenge_methods_supported.includes('S256'))
  const denied = await request('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  })
  assert.equal(denied.status, 401)
  assert.match(denied.headers.get('www-authenticate') || '', /resource_metadata/)
  console.log('Verified OAuth discovery, PKCE and the anonymous access challenge.')
}
