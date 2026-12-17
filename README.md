# MONO — Estúdio de conteúdo

Ideias, artes, legendas e calendário para o Instagram da MONO
(Natureshell e Lith).

## Rodar

Dê dois cliques em `iniciar.cmd` ou use o terminal:

```bash
npm start        # http://localhost:8095
npm run dev      # reinicia o servidor ao editar servidor.js
npm test
```

Precisa só do Node 20 ou mais novo. Não há dependências para instalar.

## Onde fica cada coisa

- `servidor.js`: entrega o site e grava o trabalho.
- `public/dados/conteudo.js`: ideias, legendas e dados do catálogo.
- `public/dados/layouts.js`: desenho das artes.
- `public/dados/estudio.js` e `estudio.css`: telas.
- `public/dados/lith.js`, `marca.js`, `fotos.js`, `fontes.css`: texturas,
  logos, fotos e fontes embutidas.
- `public/imagens/`: cópia das imagens padrão em arquivos (`npm run imagens`).
- `salvos/`: conteúdos, fotos enviadas e cores cadastradas. Fica fora do git.
  `salvos/copias/` guarda até 10 cópias de cada arquivo, uma por dia de uso.

## Na Vercel

A Vercel publica só a pasta `public/`, como site estático (`vercel.json`). O
`servidor.js` não vai junto: não o renomeie para `server.js`, `index.js` ou
`app.js`, porque a Vercel tentaria executá-lo como função.

Sem servidor, cada pessoa salva no próprio navegador. Para passar conteúdo
adiante, use **Salvar cópia** e **Importar**.

## Limites

- O servidor local responde só neste computador e não tem login. Não o exponha na
  internet ou na rede sem antes incluir um.
- No servidor local, se duas abas editarem ao mesmo tempo, a segunda recebe um aviso para
  recarregar em vez de apagar o trabalho da primeira.
- O Estúdio não publica no Instagram. O que falta para isso está em
  [INTEGRACAO.md](INTEGRACAO.md).
