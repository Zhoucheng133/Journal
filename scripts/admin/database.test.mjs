import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { ConflictError, readCatalog, saveCatalog } from './database.mjs';
import { adminMiddleware } from './plugin.mjs';

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'journal-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = join(dir, 'test.sqlite');
  const db = new DatabaseSync(path);
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  db.close();
  const original = readCatalog();
  assert.deepEqual(saveCatalog(original.catalog, undefined, path), original);
  return { ...original, path };
}

test('ordered projects and nested travel data round trip through SQLite', t => {
  const { catalog, version, path } = fixture(t);
  catalog.projects.reverse();
  catalog.travel.destinations.reverse();
  catalog.projects[0].msstore = 'https://example.org/app';
  catalog.projects[0].components = [{ name: 'UI', framework: 'Vue', github: 'https://example.org/ui' }];
  const saved = saveCatalog(catalog, version, path);
  assert.notEqual(saved.version, version);
  assert.deepEqual(readCatalog(path).catalog, catalog);
  assert.throws(() => saveCatalog(catalog, version, path), ConflictError);
  assert.deepEqual(readCatalog(path), saved);
});

test('invalid edits and database failures leave the previous snapshot intact', t => {
  const { catalog, version, path } = fixture(t);
  const reject = (edit, pattern) => {
    const next = structuredClone(catalog);
    edit(next);
    assert.throws(() => saveCatalog(next, version, path), pattern);
    assert.deepEqual(readCatalog(path), { catalog, version });
  };
  reject(data => data.travel.destinations = [], /首页推荐/);
  reject(data => data.projects.push(data.projects[0]), /锚点/);
  reject(data => data.projects[0].github = 'javascript:alert(1)', /HTTPS/);
  const db = new DatabaseSync(path);
  db.exec("CREATE TRIGGER fail BEFORE INSERT ON featured BEGIN SELECT RAISE(ABORT, 'rollback'); END");
  db.close();
  reject(data => data.projects.pop(), /rollback/);
});

test('admin only accepts loopback traffic and same-origin writes', async () => {
  const host = 'localhost:4321';
  for (const [remoteAddress, headers] of [
    ['192.0.2.1', { host, origin: 'http://' + host }],
    ['127.0.0.1', { host: 'example.org', origin: 'http://example.org' }],
    ['::1', { host, origin: 'http://localhost:8000' }],
    ['::1', { host }],
  ]) {
    const request = { url: '/admin/api', method: 'PUT', headers, socket: { remoteAddress } };
    const response = { setHeader() {}, writeHead(status) { assert.equal(status, 403); return this; }, end() {} };
    await adminMiddleware(request, response);
  }
});
