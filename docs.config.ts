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
    demo: 'site/_demo.tsx',
    features: [
      {
        title: 'Every story',
        description: 'Pick a component: the frame loads its story from the published Storybook, as it runs there.',
        icon: 'books',
      },
      {
        title: 'Theme toolbar',
        description: 'The same theme global as the Storybook toolbar, passed to the story through its URL.',
        icon: 'palette',
      },
      {
        title: 'Light and dark',
        description: 'The mode global: the story re-renders in the other colour scheme.',
        icon: 'circle-half',
      },
      {
        title: 'The story itself',
        description: 'Not a capture: the frame is the live story, keyboard and screen reader included.',
        icon: 'browser',
      },
      {
        title: 'Shareable state',
        description: 'Story and globals live in the URL; open the same view in the full Storybook.',
        icon: 'link',
      },
      {
        title: 'Accessibility checks',
        description: 'The a11y addon runs on every story; a violation fails the test run.',
        icon: 'wheelchair',
      },
    ],
    specs: [
      { label: 'Stories', value: '144' },
      { label: 'Components', value: '11' },
      { label: 'Token pages', value: '3' },
      { label: 'Themes', value: '4' },
    ],
  },
  nav: [{ label: 'Storybook', href: 'https://getnothing.github.io/ui/storybook/' }],
  llms: false,
} satisfies DocsConfig;
