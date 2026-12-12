import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { buildManifest, staleFiles, isSafePath } from './manifest.mjs'

const cli = join(dirname(fileURLToPath(import.meta.url)), 'manifest.mjs')

function tree(files) {
  const dir = mkdtempSync(join(tmpdir(), 'manifest-'))
  for (const f of files) {
    mkdirSync(dirname(join(dir, f)), { recursive: true })
    writeFileSync(join(dir, f), 'x')
  }
  return dir
}

test('build lists nested files sorted with POSIX paths', () => {
  const dir = tree(['z.txt', 'a/b/c.js', 'a/b.js', 'index.html'])
  try {
    assert.deepEqual(buildManifest(dir).files, ['a/b.js', 'a/b/c.js', 'index.html', 'z.txt'])
    const out = JSON.parse(execFileSync('node', [cli, 'build', dir], { encoding: 'utf8' }))
    assert.deepEqual(out.files, ['a/b.js', 'a/b/c.js', 'index.html', 'z.txt'])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('stale returns only files removed from the new manifest', () => {
  assert.deepEqual(
    staleFiles({ files: ['a.html', 'old.js', 'keep.js'] }, { files: ['a.html', 'keep.js', 'new.js'] }),
    ['old.js'],
  )
  assert.deepEqual(staleFiles({ files: [] }, { files: ['x'] }), [])
})

test('stale never emits unsafe paths', () => {
  const old = { files: ['.htaccess', '../x', '/etc/x', 'a/../../x', 'C:/x', 'a\\b', 'ok/.htaccess', 'a\nb', '', './x', 'real.js', 42] }
  assert.deepEqual(staleFiles(old, { files: [] }), ['ok/.htaccess', 'real.js'])
  assert.equal(isSafePath('.htaccess'), false)
  assert.equal(isSafePath('sub/.htaccess'), true)
})

test('stale CLI prints one path per line and tolerates a bad old manifest', () => {
  const dir = mkdtempSync(join(tmpdir(), 'manifest-'))
  try {
    writeFileSync(join(dir, 'old.json'), JSON.stringify({ files: ['a', 'b', '.htaccess'] }))
    writeFileSync(join(dir, 'new.json'), JSON.stringify({ files: ['a'] }))
    assert.equal(execFileSync('node', [cli, 'stale', join(dir, 'old.json'), join(dir, 'new.json')], { encoding: 'utf8' }), 'b\n')
    writeFileSync(join(dir, 'bad.json'), 'not json')
    assert.equal(execFileSync('node', [cli, 'stale', join(dir, 'bad.json'), join(dir, 'new.json')], { encoding: 'utf8' }), '')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
