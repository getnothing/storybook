<div align="center">
  <img src=".github/logo.svg" width="96" alt="nothing storybook" />
  <h1>nothing storybook</h1>
  <p><strong>The living catalogue of nothing ui.</strong></p>
  <p>Every component story and the token foundations, with a toolbar for theme, mode, density and icon style.</p>
  <p><a href="https://getnothing.github.io/storybook/">Website</a> · <a href="https://getnothing.github.io/ui/storybook/">Storybook</a> · <a href="https://getnothing.github.io/ui/">Docs</a> · <a href="https://github.com/getnothing/ui/releases">Changelog</a></p>

[![License: MIT](https://img.shields.io/badge/license-MIT-44474a)](LICENSE)
[![CI](https://github.com/getnothing/storybook/actions/workflows/ci.yml/badge.svg)](https://github.com/getnothing/storybook/actions/workflows/ci.yml)
[![Built by AI](https://img.shields.io/badge/built%20by-AI%20agents-8ccfe8)](#-built-by-ai)

</div>

<p align="center"><img src=".github/assets/hero.webp" width="860" alt="The same confirmation dialog in the neutral, neo-brutalist and editorial themes, light and dark" /></p>

> [!NOTE]
> Live at [getnothing.github.io/ui/storybook](https://getnothing.github.io/ui/storybook/). Stories live next to each
> component in [getnothing/ui](https://github.com/getnothing/ui); this repository holds the Storybook setup.

## 📖 Table of Contents

- [✨ What it is](#-what-it-is)
- [⚙️ How it works](#%EF%B8%8F-how-it-works)
- [🚀 Usage](#-usage)
- [🛠️ Build from source](#%EF%B8%8F-build-from-source)
- [📂 Project layout](#-project-layout)
- [🤖 Built by AI](#-built-by-ai)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [⭐ Star History](#-star-history)

## ✨ What it is

The living catalogue of [nothing ui](https://github.com/getnothing/ui): every component story, the design token
foundations, and a toolbar to switch **theme** (Neutral, Neo-brutalist, Editorial, Site), **mode** (light, dark,
system), **density** and **icon style** on any story.

## ⚙️ How it works

- Component stories come from `@getnothing/ui` itself (`src/**/*.stories.tsx`, next to each component); this repo
  adds the foundations (colours, typography, layout) and the Storybook setup.
- Every story is also a test: Vitest runs them in headless Chromium with the a11y addon set to fail on any axe
  violation, plus each story's `play` interaction test.
- Each story runs three times: on a desktop window (1200 × 900), at 400 % zoom (320 × 256 CSS px, WCAG 1.4.10) and at
  200 % zoom (640 × 400 CSS px at a device pixel ratio of 2, WCAG 1.4.4). After each one, the reflow checks
  (`.storybook/reflow.ts`) fail the story if the page scrolls horizontally or if an action cannot be brought into
  view and clicked. Both zoom viewports are also in the toolbar.

## 🚀 Usage

```sh
pnpm --filter @getnothing/storybook dev      # http://localhost:6006
pnpm --filter @getnothing/storybook test     # story tests in Chromium (run `pnpm exec playwright install chromium` once)
pnpm --filter @getnothing/storybook build    # static build in storybook-static/
```

## 🛠️ Build from source

Work inside [getnothing/monorepo](https://github.com/getnothing/monorepo), where this repository is the
`apps/storybook` submodule and `@getnothing/ui` is linked to its `packages/ui` checkout, so component edits
hot-reload:

```sh
git clone https://github.com/getnothing/monorepo.git getnothing && cd getnothing
git submodule update --init packages/config packages/icons packages/ui apps/storybook
pnpm install
pnpm --filter @getnothing/storybook dev
```

## 📂 Project layout

```text
storybook/
├── .storybook/   main and preview config, the theme / mode / density / icon toolbar, the reflow checks
└── src/          foundation stories (colours, typography, layout)
```

## 🤖 Built by AI

nothing storybook is written by AI coding agents ([Claude Code](https://claude.com/claude-code)) directed and reviewed by the
getnothing maintainer. Every change goes through a pull request, tests and CI.

## 🤝 Contributing

Issues and pull requests are welcome. Component stories belong in [getnothing/ui](https://github.com/getnothing/ui),
next to their component; commits follow [gitmoji](https://gitmoji.dev).

## 📄 License

[MIT](LICENSE)

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=getnothing/storybook&type=Date)](https://star-history.com/#getnothing/storybook&Date)
