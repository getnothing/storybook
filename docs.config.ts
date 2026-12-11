// The full Storybook is built and published with nothing ui, at https://getnothing.github.io/ui/storybook/. This site
// is its front door: one home page, no content directory.
import type { DocsConfig } from '@getnothing/docs';

export default {
  project: 'storybook',
  title: 'nothing storybook',
  tagline: 'The living catalogue of nothing ui: every component story, the token foundations and a theme toolbar.',
  repo: 'getnothing/storybook',
  contentDir: false,
  home: {
    actions: [
      { label: 'Open Storybook', href: 'https://getnothing.github.io/ui/storybook/', variant: 'primary' },
      { label: 'nothing ui docs', href: 'https://getnothing.github.io/ui/', variant: 'secondary' },
    ],
    features: [
      {
        title: 'Every story',
        description: 'Each component in its variants, sizes, states, compositions and edge cases, tested in a browser.',
        icon: 'books',
      },
      {
        title: 'Theme toolbar',
        description: 'Switch theme, light or dark mode, density and icon style on any story.',
        icon: 'palette',
      },
      {
        title: 'Accessibility checks',
        description: 'The a11y addon runs on every story; a violation fails the test run.',
        icon: 'wheelchair',
      },
    ],
  },
  nav: [{ label: 'Storybook', href: 'https://getnothing.github.io/ui/storybook/' }],
  llms: false,
} satisfies DocsConfig;
