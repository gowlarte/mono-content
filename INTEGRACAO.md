# Integração com o Instagram

Guia para quem vai ligar o Estúdio à conta da MONO. O Estúdio cria os
conteúdos e entrega cada um pronto para envio. Falta construir o servidor que
guarda, agenda e publica.

## O que já existe

- Artes desenhadas no navegador (canvas), em 1080 x 1350 (feed) e 1080 x 1920
  (story).
- Aba **Publicação** de cada conteúdo com data, horário (Brasília), situação e o
  botão **Baixar pacote**.
- `window.MonoIntegracao`, a porta de entrada no código (no fim de
  `public/dados/estudio.js`).
- Imagens padrão em arquivos, em `public/imagens/`, listadas em
  `public/imagens/catalogo.json`.

## O que falta construir

1. **Login.** O site é aberto. Qualquer rota que publique precisa conferir quem
   está pedindo, no servidor.
2. **Armazenamento.** Na internet, os conteúdos ficam só no navegador de quem os
   criou (IndexedDB). Os agendados precisam ir para um banco, e os JPEGs para um
   endereço HTTPS público, de onde o Instagram baixa cada arquivo.
3. **Disparo no horário.** A documentação da API não traz agendamento. Um processo
   no servidor precisa chamar a API na hora certa.
4. **Conexão com a API** e renovação do token.
5. **Botão no Estúdio** que chama o servidor.

## Usar os dados do Estúdio

```js
// Resumo de todos os conteúdos, sem gerar as artes
MonoIntegracao.listar();

// Dados e artes em JPEG de um conteúdo
const { dados, arquivos } = await MonoIntegracao.pacote(id);

// Depois que o Instagram confirmar a publicação
await MonoIntegracao.marcarPublicado(id);
```

`window.MonoIntegracao` só existe depois que a página termina de carregar.
`arquivos` é uma lista de `File` em JPEG, na ordem do carrossel. `dados` é o mesmo
conteúdo do `post.json` que vem no pacote baixado:

| Campo | Conteúdo |
|---|---|
| `versao` | Versão deste formato. Hoje é `1` |
| `id`, `titulo` | Identificação no Estúdio |
| `tipo` | `post`, `carrossel`, `story` ou `reel` |
| `midia` | `IMAGE`, `CAROUSEL`, `STORIES` ou `REELS` |
| `situacao` | `rascunho`, `pronto` ou `publicado` |
| `publicarEm` | Ex.: `2027-01-15T10:30:00-03:00`, ou `null` sem data ou horário |
| `legenda` | Texto final, já com as hashtags. Vazia em story |
| `orientacao` | Só em story: instrução interna, não publicar |
| `roteiro` | Roteiro em texto, quando houver cenas |
| `imagens` | `arquivo`, `largura`, `altura` e `bytes` de cada arte |
| `podePublicar` | `true` quando não há bloqueios |
| `bloqueios`, `avisos` | Listas com `titulo` e `detalhe` |

- Publique só com `podePublicar: true`, calculado por `pacote()`. Em `listar()`
  ele é sempre `false`, porque falta conferir se o texto cabe na arte.
- `avisos` não bloqueiam, mas mostre a quem aprova. É onde aparecem, por exemplo,
  fotos sem direito de uso confirmado.
- Esses campos vêm do navegador. O servidor precisa validar tudo de novo.

Exemplo de envio para uma rota que vocês vão criar:

```js
const { dados, arquivos } = await MonoIntegracao.pacote(id);
if (!dados.podePublicar) throw new Error(dados.bloqueios[0].titulo);
const form = new FormData();
form.append('post', JSON.stringify(dados));
for (const arquivo of arquivos) form.append('imagens', arquivo);
const r = await fetch('/api/agendar', { method: 'POST', body: form });
if (!r.ok) throw new Error('Falha ao agendar');
```

Gere e envie os JPEGs na hora de agendar. As artes dependem das fotos e fontes
carregadas no navegador, e o servidor não tem como desenhá-las sem um navegador.

## Publicar pela API

Regras lidas na documentação da Meta em 17/12/2026. Confira antes de implementar:
[publicação de conteúdo](https://developers.facebook.com/docs/instagram-platform/content-publishing/),
[visão geral](https://developers.facebook.com/docs/instagram-platform/overview/) e
[login](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login/).

- A conta precisa ser profissional (empresa ou criador). Com o login do Instagram,
  não exige página no Facebook.
- Para publicar só na conta própria, basta o Standard Access, sem App Review.
- Permissões: `instagram_business_basic` e `instagram_business_content_publish`.
- JPEG é o único formato de imagem aceito.
- Carrossel: até 20 itens, cortados na proporção do primeiro.
- O limite diário aparece como 100 publicações em um trecho e 50 em outro.
  Consulte `GET /{ig-id}/content_publishing_limit`.
- O token longo vale 60 dias e pode ser renovado depois de 24 horas. Se vencer, é
  preciso autorizar de novo.

Sequência:

1. **Post:** `POST /{ig-id}/media` com `image_url` e `caption`.
   **Story:** o mesmo, com `media_type=STORIES` e sem legenda. Cada arte é um story.
   **Carrossel:** um `POST /{ig-id}/media` por arte com `is_carousel_item=true`, e
   depois outro com `media_type=CAROUSEL`, `children` e `caption`.
2. Consulte `GET /{container-id}?fields=status_code` até dar `FINISHED`.
3. `POST /{ig-id}/media_publish` com `creation_id`.

O container expira se não for publicado em 24 horas. Crie-o perto do horário
marcado, não no momento do agendamento.

Reels precisam de vídeo, que o Estúdio não gera.

## Cuidados

- **Este repositório é público.** Tokens e o segredo do aplicativo ficam em
  variáveis de ambiente no servidor, nunca aqui nem no código do navegador.
- **Evite publicar duas vezes.** Use o `id` do conteúdo como chave única e grave o
  estado de cada envio. Se `media_publish` não responder, confira na conta antes de
  tentar de novo.
- **Mostre as falhas** para a equipe, com o motivo.
- **Vercel:** hoje ela publica só `public/`, como site estático. Para usar funções,
  crie a pasta `api/` na raiz. Confira no plano contratado os limites de tarefas
  agendadas e de uso comercial.
- **Local e online são diferentes.** Em `localhost`, `servidor.js` já responde em
  `/api/estado`, `/api/fotos` e `/api/cores`. Ele não tem login e não deve ir para
  a internet. As rotas novas não existem nele.

## Imagens padrão

| Pasta em `public/imagens/` | Conteúdo |
|---|---|
| `fotos/` | 53 fotos de obras e ambientes |
| `natureshell/` | Réguas, placas e texturas das 5 cores |
| `lith/` | Texturas e lâminas de Travertino, Ondulado e Concreto |
| `composicoes/` | Composições de produto, com fundo transparente |
| `logos/`, `selos/` | Logos (SVG em bronze) e selos |

No site, cada uma abre em `/imagens/...`. São cópias: o Estúdio usa as versões
embutidas em `public/dados/`. Ao alterar uma embutida, rode `npm run imagens`. O
`npm test` acusa quando as duas ficam diferentes.

No catálogo, `tipo: "ilustrativa"` indica imagem que não é obra real, e `direitos`
indica uso a confirmar com a MONO antes de publicar.

Fotos, composições e cores enviadas pela equipe no Estúdio não estão no
repositório.
