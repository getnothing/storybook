import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import type { UserConfig } from 'vite';

/**
 * Where `@getnothing/ui` is installed. In getnothing/monorepo pnpm links it to the `packages/ui` checkout, so its
 * sources are edited live; outside the monorepo it is the published package, which ships `src` as well.
 */
export const uiRoot = dirname(createRequire(import.meta.url).resolve('@getnothing/ui/package.json'));
export const uiSrc = join(uiRoot, 'src');

/**
 * The library's `exports` point at `dist/`, which only exists after a build. Storybook aliases the public entry
 * points straight to the sources so edits hot-reload with no build step, in dev, in the static build and in the
 * Vitest browser project. Keep this map in sync with the `exports` of @getnothing/ui.
 */
const libraryAliases = [
  { find: /^@getnothing\/ui\/styles\.css$/, replacement: join(uiSrc, 'styles.css') },
  { find: /^@getnothing\/ui\/tailwind\.css$/, replacement: join(uiSrc, 'tailwind.css') },
  { find: /^@getnothing\/ui\/tokens\.css$/, replacement: join(uiSrc, 'tokens/tokens.css') },
  { find: /^@getnothing\/ui\/tokens\.json$/, replacement: join(uiSrc, 'tokens/tokens.json') },
  { find: /^@getnothing\/ui\/themes\/(.+)$/, replacement: join(uiSrc, 'themes/$1') },
  { find: /^@getnothing\/ui\/primitives$/, replacement: join(uiSrc, 'primitives/index.ts') },
  { find: /^@getnothing\/ui\/tokens$/, replacement: join(uiSrc, 'tokens/index.ts') },
  { find: /^@getnothing\/ui$/, replacement: join(uiSrc, 'index.ts') },
];

/** Shared Vite config: used by Storybook (dev and build) and by the Vitest `storybook` project. */
export function createViteConfig(env: NodeJS.ProcessEnv = process.env): UserConfig {
  const pagesBase = env.PAGES_BASE_PATH;
  return {
    // nothing ui publishes it under `/storybook/` of ui.getnothing.dev (`PAGES_BASE_PATH=/storybook`); unset, `/`.
    base: pagesBase ? `${pagesBase.replace(/\/$/, '')}/` : '/',
    resolve: { alias: libraryAliases },
    server: { fs: { allow: [uiRoot, '.'] } },
  };
}

export default createViteConfig();
