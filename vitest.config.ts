import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, type TestProjectInlineConfiguration } from 'vitest/config';

import { createViteConfig } from './vite.config.ts';

const configDir = fileURLToPath(new URL('./.storybook', import.meta.url));

/**
 * One project per viewport. The Storybook plugin sizes the page from the `viewport` global (1200×900 when none is
 * set); `zoom-400` and `zoom-200` are declared in .storybook/preview.tsx. Every story is followed by the reflow
 * checks of .storybook/reflow.ts. A story tagged `known-issue-<viewport>` fails there for a reported bug: it is
 * skipped at that viewport, and shows as skipped, until the bug is fixed.
 */
function storyProject(name: string, viewport?: string, deviceScaleFactor = 1): TestProjectInlineConfiguration {
  return {
    extends: true,
    plugins: [
      storybookTest({
        configDir,
        initialGlobals: viewport ? { viewport: { value: viewport } } : {},
        tags: { skip: viewport ? [`known-issue-${viewport}`] : [] },
      }),
    ],
    test: {
      name,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright({ contextOptions: { deviceScaleFactor } }),
        instances: [{ browser: 'chromium' }],
      },
    },
  };
}

// Stories run as browser tests in headless Chromium. Run with `pnpm test` (or `pnpm test:stories` at the root).
export default defineConfig({
  ...createViteConfig(),
  test: {
    passWithNoTests: true,
    projects: [
      // A desktop window.
      storyProject('storybook'),
      // 400 % zoom of a 1280×1024 window: 320×256 CSS px (WCAG 1.4.10 reflow).
      storyProject('storybook-zoom-400', 'zoom-400'),
      // 200 % zoom of a 1280×800 window: 640×400 CSS px at a device pixel ratio of 2 (WCAG 1.4.4 resize text).
      storyProject('storybook-zoom-200', 'zoom-200', 2),
    ],
  },
});
