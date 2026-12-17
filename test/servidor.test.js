import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { criarServidor } from '../servidor.js';

async function ligar(t) {
  const salvos = await fs.mkdtemp(path.join(os.tmpdir(), 'mono-'));
  const s = criarServidor({ salvos });
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  t.after(async () => { s.closeAllConnections(); s.close(); await fs.rm(salvos, { recursive: true, force: true }); });
  const porta = s.address().port, url = `http://127.0.0.1:${porta}`;
  const put = (k, o, h = {}) => fetch(`${url}/api/${k}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...h }, body: typeof o === 'string' ? o : JSON.stringify(o) });
  // http.request não normaliza o caminho nem protege o cabeçalho Host
  const cru = (p, headers = {}) => new Promise((ok, e) => http.get({ port: porta, host: '127.0.0.1', path: p, headers }, (r) => { r.resume(); ok(r.statusCode); }).on('error', e));
  return { url, put, cru, salvos };
}

test('entrega a página e os arquivos', async (t) => {
  const { url } = await ligar(t);
  const r = await fetch(url);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /Estúdio de conteúdo/);
  const js = await fetch(`${url}/dados/layouts.js`);
  assert.match(js.headers.get('content-type'), /javascript/);
  await js.arrayBuffer();
  assert.equal((await fetch(`${url}/dados/layouts.js`, { headers: { 'If-None-Match': js.headers.get('etag') } })).status, 304);
});

test('grava, lê de volta e recusa versão antiga', async (t) => {
  const { url, put } = await ligar(t);
  assert.deepEqual(await (await fetch(`${url}/api/estado`)).json(), { rev: 0, valor: null });
  assert.equal((await put('estado', { rev: 0, valor: { posts: ['á'] } })).status, 200);
  assert.equal((await put('estado', { rev: 0, valor: { posts: [] } })).status, 409);
  assert.deepEqual(await (await fetch(`${url}/api/estado`)).json(), { rev: 1, valor: { posts: ['á'] } });
});

test('gravações simultâneas: só uma vence', async (t) => {
  const { put } = await ligar(t);
  const r = await Promise.all([1, 2, 3, 4].map((n) => put('cores', { rev: 0, valor: [n] })));
  assert.deepEqual(r.map((x) => x.status).sort(), [200, 409, 409, 409]);
});

test('não sobrescreve arquivo corrompido', async (t) => {
  const { put, salvos } = await ligar(t);
  t.mock.method(console, 'error', () => {});
  await fs.writeFile(path.join(salvos, 'estado.json'), '{quebrado');
  assert.equal((await put('estado', { rev: 0, valor: {} })).status, 500);
  assert.equal(await fs.readFile(path.join(salvos, 'estado.json'), 'utf8'), '{quebrado');
});

test('recusa dados e acessos indevidos', async (t) => {
  const { put, cru } = await ligar(t);
  assert.equal((await put('estado', '{x')).status, 400);
  assert.equal((await put('estado', { rev: 0, valor: [] })).status, 400);
  assert.equal((await put('outro', { rev: 0, valor: {} })).status, 404);
  assert.equal((await put('estado', { rev: 0, valor: {} }, { Origin: 'http://exemplo.com' })).status, 403);
  assert.equal(await cru('/', { Host: 'exemplo.com' }), 403);
  for (const p of ['/../package.json', '/..%2fpackage.json', '/..%5cservidor.js', '/%']) assert.notEqual(await cru(p), 200, p);
});
