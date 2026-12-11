# nothing storybook

The living catalogue of [nothing ui](https://github.com/getnothing/ui): every component story, the design token
foundations, and a toolbar to switch **theme** (Neutral, Neo-brutalist, Editorial, Site), **mode** (light, dark,
system), **density** and **icon style** on any story.

**Live:** [getnothing.github.io/storybook](https://getnothing.github.io/storybook/)

## What runs here

- Component stories come from `@getnothing/ui` itself (`src/**/*.stories.tsx`, next to each component); this repo
  adds the foundations (colours, typography, layout) and the Storybook setup.
- Every story is also a test: Vitest runs them in headless Chromium with the a11y addon set to fail on any axe
  violation, plus each story's `play` interaction test.

## Develop

Work inside [getnothing/monorepo](https://github.com/getnothing/monorepo), where this repository is the
`apps/storybook` submodule and `@getnothing/ui` is linked to its `packages/ui` checkout, so component edits
hot-reload:

```sh
pnpm --filter @getnothing/storybook dev      # http://localhost:6006
pnpm --filter @getnothing/storybook test     # story tests in Chromium (run `pnpm exec playwright install chromium` once)
pnpm --filter @getnothing/storybook build    # static build in storybook-static/
```

## License

MIT
