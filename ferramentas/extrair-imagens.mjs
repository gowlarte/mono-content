// Grava em public/imagens/ uma cópia, em arquivos, das imagens embutidas em public/dados/*.js.
// O Estúdio continua usando as embutidas. Rode "npm run imagens" depois de alterá-las.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PUBLICO = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'public');
export const DESTINO = path.join(PUBLICO, 'imagens');
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const BRONZE = '#805B33';
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Devolve { catalogo, arquivos: Map(caminho -> Buffer) }, sem gravar nada.
export async function montar() {
  const w = {};
  for (const f of ['marca', 'fotos', 'lith']) new Function('window', `with(window){${await fs.readFile(path.join(PUBLICO, 'dados', `${f}.js`), 'utf8')}}`)(w);
  const arquivos = new Map(), catalogo = [];
  const por = (nome, uri, info) => {
    const m = /^data:(image\/[a-z]+);base64,(.+)$/s.exec(uri);
    if (!m || !EXT[m[1]]) throw new Error(`Imagem em formato inesperado: ${nome}`);
    const arquivo = `${nome}.${EXT[m[1]]}`;
    if (arquivos.has(arquivo)) throw new Error(`Nome repetido: ${arquivo}`);
    arquivos.set(arquivo, Buffer.from(m[2], 'base64'));
    catalogo.push({ arquivo, ...info });
  };
  for (const { src, mini, ...info } of w.MONO_FOTOS) por(`fotos/${slug(info.id)}`, src, info);
  for (const [cor, c] of Object.entries(w.MONO_CORES)) for (const k of ['ripado', 'liso', 'placa', 'textura']) por(`natureshell/${slug(cor)}-${k}`, c[k], { linha: 'Natureshell', cor, peca: k });
  for (const [cor, c] of Object.entries(w.MONO_LITH)) for (const k of ['textura', 'dobra']) por(`lith/${slug(cor)}-${k}`, c[k], { linha: 'Lith', cor, nomeTecnico: c.tec, peca: k });
  for (const [id, src] of Object.entries(w.MONO_PRODUTOS)) por(`composicoes/${slug(id)}`, src, { id });
  for (const [id, src] of Object.entries(w.MONO_SELOS)) por(`selos/${slug(id)}`, src, { id });
  for (const [id, l] of Object.entries(w.MONO_LOGOS)) {
    if (typeof l === 'string') { por(`logos/${slug(id)}`, l, { id }); continue; }
    const arquivo = `logos/${slug(id)}.svg`;
    arquivos.set(arquivo, Buffer.from(l.svg.replace(/\r\n/g, '\n').replace(/currentColor/g, BRONZE)));
    catalogo.push({ arquivo, id });
  }
  arquivos.set('catalogo.json', Buffer.from(JSON.stringify(catalogo, null, 1) + '\n'));
  return { catalogo, arquivos };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const { arquivos } = await montar();
  let bytes = 0;
  for (const [nome, dados] of arquivos) {
    const f = path.join(DESTINO, nome);
    await fs.mkdir(path.dirname(f), { recursive: true });
    await fs.writeFile(f, dados);
    bytes += dados.length;
  }
  console.log(`${arquivos.size - 1} imagens em public/imagens (${(bytes / 1048576).toFixed(1)} MB)`);
}
