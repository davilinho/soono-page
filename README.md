<div align="center">

<img src="public/assets/logo/soono-icon.png" alt="Soono" width="120" height="120" style="border-radius: 24px;" />

# Soono — Landing page

**Cuentas atrás bonitas para los momentos que importan.**

Sitio web oficial de [Soono](https://apps.apple.com/us/app/soono/id6770985941) — la app de cuentas atrás para iOS, iPadOS, watchOS y Android.

[![Deploy](https://github.com/davilinho/soono-page/actions/workflows/deploy.yml/badge.svg)](https://github.com/davilinho/soono-page/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-5.14-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/license-MIT-5F27CD)](#-licencia)

[🌐 Web](https://davilinho.github.io/soono-page/) · [📱 App Store](https://apps.apple.com/us/app/soono/id6770985941) · [🤖 Google Play](https://play.google.com/store/apps/details?id=com.soono.android) · [🔒 Privacidad](https://davilinho.github.io/soono-page/privacy/) · [💬 Soporte](https://davilinho.github.io/soono-page/support/)

</div>

---

## ✨ Características

- 🎨 **Diseño cuidado** con sistema de tokens, paleta `--color-accent` (#5F27CD), modos claro y oscuro automáticos.
- 🌍 **i18n nativo** en 7 idiomas: `es` (por defecto), `en`, `ca`, `it`, `pt-PT`, `fr`, `de`.
- 🔍 **SEO completo**: meta tags, Open Graph, Twitter Cards, `hreflang` por locale, JSON-LD `MobileApplication`, `sitemap.xml` y `robots.txt`.
- ⚡ **100% estático** generado con Astro: HTML puro, sin JS de cliente innecesario.
- 📱 **Mobile-first y responsive** con Tailwind CSS v4.
- ♿ **Accesible**: contraste alto, jerarquía semántica, navegación por teclado.
- 🔒 **Páginas legales propias**: política de privacidad y soporte unificados iOS + Android, traducidos a los 7 idiomas.

## 🛠 Stack

| Capa | Tecnología |
|------|------------|
| Framework | [Astro 5.14](https://astro.build) (static output) |
| Estilos | [Tailwind CSS v4.1](https://tailwindcss.com) vía `@tailwindcss/vite` |
| Lenguaje | TypeScript `strict` con alias `~/*` → `src/*` |
| Sitemap | [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) (i18n-aware) |
| Hosting | GitHub Pages (`base: /soono-page`) |
| CI/CD | GitHub Actions — `withastro/action@v3` + `actions/deploy-pages@v4` |

## 🚀 Inicio rápido

Requisitos: **Node 20+** (recomendado 20 LTS, fijado en [`.nvmrc`](./.nvmrc)).

```bash
# clonar
git clone https://github.com/davilinho/soono-page.git
cd soono-page

# instalar dependencias
npm install

# arrancar en local → http://localhost:4321/soono-page/
npm run dev

# build de producción → ./dist
npm run build

# previsualizar el build
npm run preview

# typecheck Astro + TS
npm run check
```

> 💡 Si tu `~/.npmrc` global apunta a un registro privado (Artifactory, Verdaccio…), este repo incluye un [`.npmrc`](./.npmrc) local que fuerza el registry público de npm.

## 📁 Estructura

```text
soono-page/
├── public/
│   ├── apple-touch-icon.png
│   ├── manifest.webmanifest
│   ├── robots.txt
│   └── assets/
│       ├── logo/            # icono Soono 1024×1024
│       ├── screenshots/     # hero.png + ios/*.png + android/*.png
│       └── video/           # soono-demo.mp4 + poster.jpg (vertical)
├── src/
│   ├── components/
│   │   ├── sections/        # Hero · Features · Gallery · VideoDemo · Faq
│   │   ├── Header.astro · Footer.astro · PageContent.astro
│   │   ├── PrivacyPage.astro · SupportPage.astro
│   │   ├── StoreBadge.astro · LangSwitcher.astro
│   │   └── Button.astro · Container.astro · Section.astro
│   ├── content/
│   │   ├── privacy.ts       # política de privacidad (7 idiomas)
│   │   └── support.ts       # contenido de soporte (7 idiomas)
│   ├── layouts/
│   │   └── BaseLayout.astro # <head> SEO + hreflang + JSON-LD
│   ├── i18n/
│   │   ├── index.ts         # LOCALES · getTranslation · localizedHref
│   │   └── {locale}.json    # cadenas UI por idioma
│   ├── pages/
│   │   ├── index.astro            # home (es)
│   │   ├── privacy.astro          # /privacy/ (es)
│   │   ├── support.astro          # /support/ (es)
│   │   └── [locale]/
│   │       ├── index.astro        # /{locale}/
│   │       ├── privacy.astro      # /{locale}/privacy/
│   │       └── support.astro      # /{locale}/support/
│   └── styles/
│       └── global.css       # @theme + tokens + scroll-padding
├── .github/workflows/deploy.yml
├── astro.config.mjs
└── package.json
```

## 🌐 i18n

7 locales soportados, todos generan ruta estática:

| Locale | URL home | URL privacidad | URL soporte |
|--------|----------|----------------|-------------|
| `es` (default) | `/` | `/privacy/` | `/support/` |
| `en` | `/en/` | `/en/privacy/` | `/en/support/` |
| `ca` | `/ca/` | `/ca/privacy/` | `/ca/support/` |
| `it` | `/it/` | `/it/privacy/` | `/it/support/` |
| `pt-PT` | `/pt-PT/` | `/pt-PT/privacy/` | `/pt-PT/support/` |
| `fr` | `/fr/` | `/fr/privacy/` | `/fr/support/` |
| `de` | `/de/` | `/de/privacy/` | `/de/support/` |

- Cadenas UI cortas en `src/i18n/{locale}.json`.
- Contenidos largos (privacidad, soporte) tipados en `src/content/*.ts`.
- Para añadir un idioma: extender `LOCALES` en [`src/i18n/index.ts`](./src/i18n/index.ts), crear el JSON y añadir las entradas en `privacy.ts` y `support.ts`.

## 🎨 Sistema de diseño

Tokens definidos con la directiva `@theme` de Tailwind v4 en [`src/styles/global.css`](./src/styles/global.css):

```css
@theme {
  --color-accent: #5F27CD;        /* púrpura Soono */
  --color-accent-50 … 900;        /* escala completa */
  --radius-soft / -card / -hero;
  --shadow-soft / -card;
}
```

Variables semánticas con modo oscuro automático vía `prefers-color-scheme`:

```css
:root  { --bg --fg --muted --surface --border }
```

## 🚢 Deploy

El workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) se dispara en cada push a `main`:

1. `npm ci` con Node 20.
2. `astro build` → `./dist`.
3. Publica con `actions/deploy-pages@v4`.

Para habilitar GitHub Pages:

1. **Settings** → **Pages** → **Source: GitHub Actions**.
2. Hacer push a `main`.
3. La web queda servida en `https://davilinho.github.io/soono-page/`.

## 📦 Assets requeridos

Coloca en `public/assets/`:

| Ruta | Descripción | Tamaño / formato |
|------|-------------|------------------|
| `logo/soono-icon.png` | Icono principal | 1024×1024 PNG |
| `screenshots/hero.png` | Mockup del hero | Vertical 9:19 |
| `screenshots/ios/01-03.png` | Capturas iOS | Vertical |
| `screenshots/android/01-02.png` | Capturas Android | Vertical |
| `video/soono-demo.mp4` | Demo de la app | Vertical 9:19, H.264, ≤ 8 MB |
| `video/poster.jpg` | Póster del vídeo | Frame vertical |
| `og/og-default.png` | Imagen social | 1200×630 |

## 🤝 Contribuir

Issues y PRs son bienvenidos en [github.com/davilinho/soono-page](https://github.com/davilinho/soono-page). Para reportes y soporte de la propia app, ver la [página de soporte](https://davilinho.github.io/soono-page/support/).

## 📄 Licencia

Código del sitio: **MIT** © [David Martín Nevado](https://github.com/davilinho).

Marca, logo, capturas y nombre **Soono** son propiedad del autor y no están cubiertos por la licencia MIT.

---

<div align="center">
Hecho con 💜 en España.
</div>
