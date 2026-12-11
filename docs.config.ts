// The full Storybook is built and published with nothing ui, at https://ui.getnothing.dev/storybook/. This site
// is its front door: one home page, no content directory.
import type { DocsConfig } from '@getnothing/docs';

/** The English list with another language's words, item by item, in the same order. */
function translate<T extends object>(items: T[], words: Array<Partial<T>>): T[] {
  return items.map((item, index) => ({ ...item, ...words[index] }));
}

const actions = [
  { label: 'Open Storybook', href: 'https://ui.getnothing.dev/storybook/', variant: 'primary' as const },
  { label: 'nothing ui docs', href: 'https://ui.getnothing.dev/', variant: 'secondary' as const },
];

const features = [
  {
    title: 'Every story',
    description: 'Pick a component: the frame loads its story from the published Storybook, as it runs there.',
    icon: 'books' as const,
  },
  {
    title: 'Theme toolbar',
    description: 'The same theme global as the Storybook toolbar, passed to the story through its URL.',
    icon: 'palette' as const,
  },
  {
    title: 'Light and dark',
    description: 'The mode global: the story re-renders in the other colour scheme.',
    icon: 'circle-half' as const,
  },
  {
    title: 'The story itself',
    description: 'Not a capture: the frame is the live story, keyboard and screen reader included.',
    icon: 'browser' as const,
  },
  {
    title: 'Shareable state',
    description: 'Story and globals live in the URL; open the same view in the full Storybook.',
    icon: 'link' as const,
  },
  {
    title: 'Accessibility checks',
    description: 'The a11y addon runs on every story; a violation fails the test run.',
    icon: 'wheelchair' as const,
  },
];

const specs = [
  { label: 'Stories', value: '144' },
  { label: 'Components', value: '11' },
  { label: 'Token pages', value: '3' },
  { label: 'Themes', value: '4' },
];

export default {
  project: 'storybook',
  title: 'nothing storybook',
  tagline: 'The living catalogue of nothing ui: every component story, the token foundations and a theme toolbar.',
  seo: {
    title: 'nothing storybook — the living catalogue of nothing ui',
  },
  repo: 'getnothing/storybook',
  contentDir: false,
  home: {
    actions,
    demo: 'site/_demo.tsx',
    features,
    specs,
  },
  nav: [{ label: 'Storybook', href: 'https://ui.getnothing.dev/storybook/' }],
  locales: ['en', 'fr', 'es'],
  translations: {
    fr: {
      tagline:
        'Le catalogue vivant de nothing ui : chaque story de composant, les fondations des tokens et une barre d’outils de thème.',
      seo: {
        title: 'nothing storybook — le catalogue vivant de nothing ui',
      },
      home: {
        actions: translate(actions, [
          { label: 'Ouvrir Storybook' },
          { label: 'Documentation de nothing ui', href: 'https://ui.getnothing.dev/fr/' },
        ]),
        features: translate(features, [
          {
            title: 'Chaque story',
            description:
              'Choisissez un composant : le cadre charge sa story depuis le Storybook publié, telle qu’elle s’y exécute.',
          },
          {
            title: 'Barre d’outils de thème',
            description:
              'Le même réglage global de thème que la barre d’outils de Storybook, transmis à la story par son URL.',
          },
          {
            title: 'Clair et sombre',
            description: 'Le réglage global du mode : la story se réaffiche dans l’autre jeu de couleurs.',
          },
          {
            title: 'La story elle-même',
            description: 'Pas une capture : le cadre est la story en direct, clavier et lecteur d’écran compris.',
          },
          {
            title: 'Un état partageable',
            description:
              'La story et les réglages globaux sont dans l’URL ; ouvrez la même vue dans le Storybook complet.',
          },
          {
            title: 'Contrôles d’accessibilité',
            description: 'L’addon a11y s’exécute sur chaque story ; une violation fait échouer les tests.',
          },
        ]),
        specs: translate(specs, [
          { label: 'Stories' },
          { label: 'Composants' },
          { label: 'Pages de tokens' },
          { label: 'Thèmes' },
        ]),
      },
    },
    es: {
      tagline:
        'El catálogo vivo de nothing ui: cada story de componente, los fundamentos de los tokens y una barra de herramientas de temas.',
      seo: {
        title: 'nothing storybook — el catálogo vivo de nothing ui',
      },
      home: {
        actions: translate(actions, [
          { label: 'Abrir Storybook' },
          { label: 'Documentación de nothing ui', href: 'https://ui.getnothing.dev/es/' },
        ]),
        features: translate(features, [
          {
            title: 'Cada story',
            description:
              'Elige un componente: el marco carga su story desde el Storybook publicado, tal como se ejecuta allí.',
          },
          {
            title: 'Barra de temas',
            description:
              'El mismo ajuste global de tema que la barra de herramientas de Storybook, pasado a la story por su URL.',
          },
          {
            title: 'Claro y oscuro',
            description: 'El ajuste global de modo: la story se vuelve a renderizar en el otro esquema de color.',
          },
          {
            title: 'La story en sí',
            description: 'No es una captura: el marco es la story en vivo, con teclado y lector de pantalla incluidos.',
          },
          {
            title: 'Estado para compartir',
            description:
              'La story y los ajustes globales viven en la URL; abre la misma vista en el Storybook completo.',
          },
          {
            title: 'Comprobaciones de accesibilidad',
            description: 'El addon a11y se ejecuta en cada story; una infracción hace fallar los tests.',
          },
        ]),
        specs: translate(specs, [
          { label: 'Stories' },
          { label: 'Componentes' },
          { label: 'Páginas de tokens' },
          { label: 'Temas' },
        ]),
      },
    },
  },
  llms: false,
} satisfies DocsConfig;
