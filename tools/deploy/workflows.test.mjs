import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const dir = join(dirname(fileURLToPath(import.meta.url)), '../../.github/workflows')
const names = ['ci', 'site-publish', 'deploy-backend', 'deploy-admin']
const load = (n) => ({ text: readFileSync(join(dir, `${n}.yml`), 'utf8'), doc: parse(readFileSync(join(dir, `${n}.yml`), 'utf8')) })
const stepsOf = (doc) => Object.values(doc.jobs).flatMap((j) => j.steps)

test('all workflows parse and have jobs with runs-on', () => {
  for (const n of names) {
    const { doc } = load(n)
    assert.ok(doc.name && doc.on && doc.jobs, n)
    for (const j of Object.values(doc.jobs)) { assert.ok(j['runs-on'], n); assert.ok(j.steps.length > 0) }
  }
  const present = readdirSync(dir)
  for (const n of names) assert.ok(present.includes(`${n}.yml`), n)
})

test('site-publish contract: triggers, concurrency, no --delete, manifest based removal', () => {
  const { text, doc } = load('site-publish')
  assert.equal(doc.on.workflow_dispatch.inputs.deployment_id.type, 'string')
  assert.equal(doc.on.workflow_dispatch.inputs.deployment_id.required, false)
  assert.deepEqual(doc.on.push['paths-ignore'], ['backend/**', 'admin/**', 'docs/**'])
  assert.equal(doc.concurrency.group, 'site-publish')
  assert.equal(doc.concurrency['cancel-in-progress'], false)
  assert.ok(!/--delete/.test(text), 'site rsync must never use --delete')
  assert.match(text, /rsync -az \.output\/public\//)
  assert.match(text, /\.deploy-manifest\.json/)
  assert.match(text, /xargs -r/)
  assert.match(text, /callback\.mjs running/)
  assert.match(text, /callback\.mjs success/)
  assert.match(text, /callback\.mjs failed/)
  const order = ['callback.mjs running', 'npm run generate', 'manifest.mjs build', 'rsync -az .output', 'xargs -r', 'callback.mjs success']
  const idx = order.map((s) => text.indexOf(s))
  assert.ok(idx.every((i) => i >= 0) && [...idx].sort((a, b) => a - b).join() === idx.join(), 'steps out of order')
})

test('backend and admin deploys', () => {
  const be = load('deploy-backend')
  assert.deepEqual(be.doc.on.push.branches, ['main'])
  assert.match(be.text, /composer install --no-dev -o/)
  for (const ex of ["'/.env'", "'/storage/'", "'/tests/'"]) assert.ok(be.text.includes(ex), ex)
  assert.match(be.text, /migrate --force && php artisan config:clear && php artisan route:clear && php artisan view:clear && php artisan event:clear && php artisan config:cache && php artisan route:cache && php artisan event:cache/)
  // optimize:clear also flushes the database cache store (publish_pending marker, rate limits, scheduler mutexes).
  assert.ok(!/optimize:clear/.test(be.text), 'deploy-backend must not run optimize:clear')
  assert.ok(!/rsync[^\n]*--delete/.test(be.text))
  const ad = load('deploy-admin')
  assert.match(ad.text, /NUXT_PUBLIC_API_BASE: https:\/\/api\.hiveecommerce\.com/)
  assert.match(ad.text, /rsync -az --delete admin\/\.output\/public\//)
  // The admin CSP only allows inline scripts by hash; the hashes are added by the generate script.
  assert.match(ad.text, /npm run generate/)
  const adminPkg = JSON.parse(readFileSync(join(dir, '../../admin/package.json'), 'utf8'))
  assert.match(adminPkg.scripts.generate, /nuxt generate && node scripts\/csp-hashes\.mjs/)
})

test('ssh host key is pinned, not scanned, and setup step is identifiable', () => {
  for (const n of ['site-publish', 'deploy-backend', 'deploy-admin']) {
    const { text, doc } = load(n)
    assert.ok(!/ssh-keyscan/.test(text), n)
    assert.match(text, /StrictHostKeyChecking yes/)
    assert.match(text, /secrets\.SSH_KNOWN_HOSTS/)
    assert.ok(stepsOf(doc).some((s) => s.id === 'ssh_setup'), n)
  }
  assert.match(load('site-publish').text, /if: failure\(\) \|\| cancelled\(\)/)
})

test('backend deploy removes stale caches before any artisan call and migrates before clearing caches', () => {
  const { text } = load('deploy-backend')
  const chain = text.slice(text.indexOf('Migrate and cache'))
  const rm = chain.indexOf('rm -f bootstrap/cache/packages.php')
  for (const f of ['services.php', 'config.php', 'routes-v7.php', 'events.php']) assert.ok(chain.includes(`bootstrap/cache/${f}`), f)
  assert.ok(rm > 0 && rm < chain.indexOf('php artisan'))
  assert.ok(chain.indexOf('artisan migrate') < chain.indexOf('artisan config:clear'))
  assert.ok(chain.indexOf('event:clear') < chain.indexOf('config:cache'))
})

test('backend deploy uses maintenance mode around the upload', () => {
  const { text } = load('deploy-backend')
  const i = (s) => text.indexOf(s)
  assert.ok(i('artisan down --retry=15') > 0 && i('artisan down --retry=15') < i('rsync -az') && i('rsync -az') < i('artisan up'))
  assert.match(text, /if: always\(\)/)
})

test('ci runs the suites', () => {
  const { text } = load('ci')
  for (const c of ['php artisan test', 'npm run typecheck', 'npm run test:tools', 'npm run test']) assert.ok(text.includes(c), c)
})

test('only known secrets are referenced and none are echoed', () => {
  const allowed = new Set(['HIVE_API_URL', 'HIVE_EXPORT_TOKEN', 'DEPLOY_CALLBACK_SECRET', 'SSH_HOST', 'SSH_PORT', 'SSH_USER', 'SSH_KEY', 'SSH_KNOWN_HOSTS', 'SITE_PATH', 'API_PATH', 'ADMIN_PATH'])
  for (const n of names) {
    const { text, doc } = load(n)
    for (const m of text.matchAll(/secrets\.([A-Z_]+)/g)) assert.ok(allowed.has(m[1]), `${n}: ${m[1]}`)
    for (const s of stepsOf(doc)) {
      // Secrets only reach shell through env, never interpolated into the script body.
      assert.ok(!/\$\{\{\s*secrets\./.test(s.run ?? ''), `${n}: secret interpolated in run`)
      assert.ok(!/echo(?!\s+"::add-mask::)[^\n]*\$\{?(SSH_KEY|DEPLOY_CALLBACK_SECRET|HIVE_EXPORT_TOKEN)\b/.test(s.run ?? ''), `${n}: echoes a secret`)
    }
  }
})

test('every step that uses a deploy path secret refuses an empty or shallow path first', () => {
  const vars = ['SITE_PATH', 'API_PATH', 'ADMIN_PATH']
  let checked = 0
  for (const n of ['site-publish', 'deploy-backend', 'deploy-admin']) {
    for (const s of stepsOf(load(n).doc)) {
      for (const v of vars) {
        if (!s.env || !(v in s.env)) continue
        checked++
        const lines = (s.run ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
        const label = `${n} / ${s.name}`
        assert.equal(lines[0], `: "\${${v}:?${v} is empty}"`, `${label}: missing empty guard as first line`)
        assert.equal(lines[1], `case "$${v}" in /*/*) ;; *) echo "${v} must be an absolute path at least two levels deep"; exit 1;; esac`, `${label}: missing depth guard`)
      }
    }
  }
  assert.ok(checked >= 9, `expected at least 9 guarded steps, saw ${checked}`)
})
