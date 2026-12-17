# MONO — Estúdio de conteúdo

Ideias, artes, legendas e calendário para o Instagram da MONO
(Natureshell e Lith).

## Rodar

Dê dois cliques em `iniciar.cmd` ou use o terminal:

```bash
npm start        # http://localhost:8095
npm run dev      # reinicia o servidor ao editar server.js
npm test
```

Precisa só do Node 20 ou mais novo. Não há dependências para instalar.

## Onde fica cada coisa

- `server.js`: entrega o site e grava o trabalho.
- `public/dados/conteudo.js`: ideias, legendas e dados do catálogo.
- `public/dados/layouts.js`: desenho das artes.
- `public/dados/estudio.js` e `estudio.css`: telas.
- `public/dados/lith.js`, `marca.js`, `fotos.js`, `fontes.css`: texturas,
  logos, fotos e fontes embutidas.
- `salvos/`: conteúdos, fotos enviadas e cores cadastradas. Fica fora do git.
  `salvos/copias/` guarda até 10 cópias de cada arquivo, uma por dia de uso.

## Limites

- O servidor responde só neste computador e não tem login. Não o exponha na
  internet ou na rede sem antes incluir um.
- Se duas abas editarem ao mesmo tempo, a segunda recebe um aviso para
  recarregar em vez de apagar o trabalho da primeira.
- O Estúdio não publica no Instagram.
