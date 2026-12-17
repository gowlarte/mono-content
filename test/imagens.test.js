import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { montar, DESTINO } from '../ferramentas/extrair-imagens.mjs';

test('public/imagens está igual às imagens embutidas', async () => {
  const { arquivos } = await montar();
  const noDisco = (await fs.readdir(DESTINO, { recursive: true, withFileTypes: true })).filter((d) => d.isFile()).map((d) => path.relative(DESTINO, path.join(d.parentPath ?? d.path, d.name)).replaceAll('\\', '/'));
  assert.deepEqual(noDisco.sort(), [...arquivos.keys()].sort(), 'rode "npm run imagens"');
  for (const [nome, dados] of arquivos) assert.ok(dados.equals(await fs.readFile(path.join(DESTINO, nome))), `${nome} mudou: rode "npm run imagens"`);
});
