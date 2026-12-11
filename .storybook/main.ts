import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

import { createViteConfig, uiSrc } from '../vite.config.ts';

const configDir = fileURLToPath(new URL('.', import.meta.url));

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  // Component stories live next to the components in @getnothing/ui.
  stories: [`${relative(configDir, uiSrc)}/**/*.stories.tsx`, '../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  viteFinal: (viteConfig) => mergeConfig(viteConfig, createViteConfig()),
};

export default config;
