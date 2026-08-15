# ClevenTech

Blog de tecnologia em **kreyòl** (e francês) para haitianos no Haiti e na diáspora. Site estático, móvel primeiro, páginas leves.

## Arranque local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321` — redirecciona para `/ht/`.

## Escrever um artigo

1. Cria `src/content/blog/ht/o-teu-slug.md` e a versão `src/content/blog/fr/...`.
2. O `translationKey` tem de ser **igual** nas duas línguas (é o que liga o seletor Kreyòl/Français).
3. `npm run dev` e vê `/ht/blog/o-teu-slug/`.

Ortografia kreyòl: oficial (Akademi Kreyòl Ayisyen). Um nativo deve rever antes de publicar.

## Deploy na Cloudflare Pages

1. Mete o repo no GitHub.
2. [Cloudflare Dashboard](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → liga o repo.
3. Definições:

| Campo | Valor |
|---|---|
| Framework | Astro |
| Build command | `npm run build` |
| Output | `dist` |
| Node | `22` |

O URL fica `https://<project>.pages.dev`. Depois aponta o domínio (`.ht` ou `.com`) e actualiza `site` em `astro.config.mjs` + `src/config.ts`.

## Stack

Astro + Markdown + Cloudflare Pages. Sem WordPress, sem JavaScript no artigo, sem Google Fonts.
