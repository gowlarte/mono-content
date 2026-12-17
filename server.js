// Servidor do Estúdio MONO: entrega a pasta public/ e guarda o trabalho em salvos/.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createReadStream } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const PUBLICO = path.join(RAIZ, 'public');
const CHAVES = ['estado', 'fotos', 'cores'];
const LIMITE = 300 * 1024 * 1024;
const COPIAS = 10;
const LOCAIS = ['localhost', '127.0.0.1', '[::1]'];
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };

export function criarServidor({ salvos = path.join(RAIZ, 'salvos') } = {}) {
  const arquivo = (k) => path.join(salvos, `${k}.json`);
  let fila = Promise.resolve(); // uma gravação por vez

  // Arquivo ausente = vazio. Arquivo corrompido = erro, para nunca ser sobrescrito em silêncio.
  async function ler(k) {
    let texto;
    try { texto = await fs.readFile(arquivo(k), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return { rev: 0, valor: null }; throw e; }
    return JSON.parse(texto);
  }

  // Guarda como o arquivo estava antes da primeira gravação de cada dia.
  async function copiaDoDia(k) {
    const pasta = path.join(salvos, 'copias');
    await fs.mkdir(pasta, { recursive: true });
    const d = new Date(), dia = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    try { await fs.copyFile(arquivo(k), path.join(pasta, `${k}-${dia}.json`), fs.constants.COPYFILE_EXCL); } catch (e) { if (!['EEXIST', 'ENOENT'].includes(e.code)) throw e; return; }
    const velhas = (await fs.readdir(pasta)).filter((f) => f.startsWith(`${k}-`)).sort().slice(0, -COPIAS);
    for (const f of velhas) await fs.unlink(path.join(pasta, f));
  }

  async function gravar(k, rev, valor) {
    const atual = await ler(k);
    if (atual.rev !== rev) return { conflito: true, rev: atual.rev };
    await copiaDoDia(k);
    const novo = { rev: rev + 1, valor };
    await fs.writeFile(arquivo(k) + '.tmp', JSON.stringify(novo));
    await fs.rename(arquivo(k) + '.tmp', arquivo(k));
    return { rev: novo.rev };
  }

  async function corpo(req) {
    const partes = []; let n = 0;
    for await (const p of req) { n += p.length; if (n > LIMITE) throw Object.assign(new Error('Conteúdo grande demais'), { status: 413 }); partes.push(p); }
    try { return JSON.parse(Buffer.concat(partes).toString('utf8')); } catch { throw Object.assign(new Error('JSON inválido'), { status: 400 }); }
  }

  const json = (res, status, o) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };

  async function api(req, res, rota) {
    if (rota === 'saude') return json(res, 200, { app: 'mono-content' });
    if (!CHAVES.includes(rota)) return json(res, 404, { erro: 'Rota inexistente' });
    if (req.method === 'GET') return json(res, 200, await ler(rota));
    if (req.method !== 'PUT') return json(res, 405, { erro: 'Método não aceito' });
    // Só a própria página pode gravar, não outros sites abertos no navegador.
    if (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`) return json(res, 403, { erro: 'Origem não permitida' });
    if (!/^application\/json/.test(req.headers['content-type'] || '')) return json(res, 415, { erro: 'Envie JSON' });
    const { rev, valor } = (await corpo(req)) || {};
    if (!Number.isInteger(rev) || valor === null || typeof valor !== 'object' || Array.isArray(valor) === (rota === 'estado')) return json(res, 400, { erro: 'Formato inválido' });
    const r = await (fila = fila.catch(() => {}).then(() => gravar(rota, rev, valor)));
    return json(res, r.conflito ? 409 : 200, r);
  }

  async function estatico(req, res, rota) {
    if (!['GET', 'HEAD'].includes(req.method)) return json(res, 405, { erro: 'Método não aceito' });
    const f = path.resolve(PUBLICO, '.' + (rota === '/' ? '/index.html' : rota));
    const info = f.startsWith(PUBLICO + path.sep) && await fs.stat(f).catch(() => null);
    if (!info || !info.isFile()) return json(res, 404, { erro: 'Arquivo não encontrado' });
    const etag = `"${info.size}-${Math.round(info.mtimeMs)}"`;
    const cab = { ETag: etag, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' };
    if (req.headers['if-none-match'] === etag) { res.writeHead(304, cab); return res.end(); }
    res.writeHead(200, { ...cab, 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Content-Length': info.size });
    if (req.method === 'HEAD') return res.end();
    createReadStream(f).on('error', () => res.destroy()).pipe(res);
  }

  return http.createServer(async (req, res) => {
    try {
      if (!LOCAIS.includes((req.headers.host || '').replace(/:\d+$/, ''))) return json(res, 403, { erro: 'Endereço não permitido' });
      let rota;
      try { rota = decodeURIComponent(req.url.split('?')[0]); } catch { return json(res, 400, { erro: 'Endereço inválido' }); }
      if (rota.includes('\0')) return json(res, 400, { erro: 'Endereço inválido' });
      await (rota.startsWith('/api/') ? api(req, res, rota.slice(5)) : estatico(req, res, rota));
    } catch (e) {
      if (!e.status) console.error(e);
      if (!res.headersSent) json(res, e.status || 500, { erro: e.status ? e.message : 'Falha no servidor' }); else res.destroy();
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const porta = Number(process.env.PORT) || 8095, url = `http://localhost:${porta}`;
  const abrir = () => { if (process.argv.includes('--abrir')) spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref(); };
  const s = criarServidor(process.env.SALVOS ? { salvos: process.env.SALVOS } : {});
  s.on('error', async (e) => {
    if (e.code !== 'EADDRINUSE') throw e;
    const nosso = await fetch(url + '/api/saude').then((r) => r.json()).then((r) => r.app === 'mono-content').catch(() => false);
    if (nosso) { console.log(`O Estúdio já está ligado em ${url}`); abrir(); } else { console.error(`A porta ${porta} está em uso por outro programa. Defina outra em PORT.`); process.exitCode = 1; }
  });
  s.listen(porta, '127.0.0.1', () => { console.log(`Estúdio MONO em ${url}\nPara desligar: Ctrl+C`); abrir(); });
}
