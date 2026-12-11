// The home's live demo: real stories of the published Storybook, framed, with its theme and mode globals.
import { useI18n } from '@getnothing/docs';
import { Button, Switch, Tabs, TabsContent, TabsList, TabsTrigger } from '@getnothing/ui';
import { useEffect, useState } from 'react';

import './_demo.css';

const en = {
  story: 'Story',
  theme: 'Theme',
  dark: 'Dark',
  frame: (story: string, theme: string, dark: boolean) =>
    `${story} story, ${theme} theme, ${dark ? 'dark' : 'light'} mode`,
  globals: 'Globals',
  open: 'Open',
  inStorybook: 'in Storybook',
};
type Copy = typeof en;
const fr: Copy = {
  story: 'Story',
  theme: 'Thème',
  dark: 'Sombre',
  frame: (story, theme, dark) => `Story ${story}, thème ${theme}, mode ${dark ? 'sombre' : 'clair'}`,
  globals: 'Globales',
  open: 'Ouvrir',
  inStorybook: 'dans Storybook',
};
const es: Copy = {
  story: 'Story',
  theme: 'Tema',
  dark: 'Oscuro',
  frame: (story, theme, dark) => `Story ${story}, tema ${theme}, modo ${dark ? 'oscuro' : 'claro'}`,
  globals: 'Globales',
  open: 'Abrir',
  inStorybook: 'en Storybook',
};
const COPY = { en, fr, es };

const STORYBOOK = 'https://ui.getnothing.dev/storybook/';
const STORIES = [
  { id: 'components-button--variants', name: 'Button' },
  { id: 'components-tabs--variants', name: 'Tabs' },
  { id: 'components-badge--variants', name: 'Badge' },
  { id: 'components-switch--default', name: 'Switch' },
  { id: 'components-input--default', name: 'Input' },
] as const;
const THEMES = ['neutral', 'site', 'editorial', 'neo-brutalist'] as const;

export default function Demo() {
  const copy = COPY[useI18n().locale];
  const [story, setStory] = useState<string>(STORIES[0].id);
  const [theme, setTheme] = useState<(typeof THEMES)[number]>('neutral');
  const [dark, setDark] = useState(false);
  // Start in the page's own mode; the switch takes over from there.
  useEffect(() => {
    const mode = document.documentElement.getAttribute('data-nt-mode');
    setDark(mode === 'dark' || (mode !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches));
  }, []);
  const globals = `theme:${theme};mode:${dark ? 'dark' : 'light'}`;

  return (
    <Tabs className="sb-demo" value={story} onValueChange={setStory} variant="pills" size="sm">
      <div data-nd-part="1" className="sb-demo-stories">
        <TabsList aria-label={copy.story}>
          {STORIES.map((entry) => (
            <TabsTrigger key={entry.id} value={entry.id}>
              {entry.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <div className="sb-demo-globals">
        <div data-nd-part="2" className="sb-demo-themes" role="group" aria-label={copy.theme}>
          {THEMES.map((name) => (
            <Button
              key={name}
              size="sm"
              variant={name === theme ? 'soft' : 'ghost'}
              tone="neutral"
              aria-pressed={name === theme}
              onClick={() => setTheme(name)}
            >
              {name}
            </Button>
          ))}
        </div>
        <div data-nd-part="3" className="sb-demo-mode">
          <Switch id="sb-demo-dark" size="sm" checked={dark} onCheckedChange={setDark} />
          <label htmlFor="sb-demo-dark">{copy.dark}</label>
        </div>
      </div>
      {STORIES.map((entry) => (
        <TabsContent key={entry.id} value={entry.id}>
          <div data-nd-part="4" className="sb-demo-stage">
            <iframe
              title={copy.frame(entry.name, theme, dark)}
              src={`${STORYBOOK}iframe.html?id=${entry.id}&viewMode=story&globals=${globals}`}
              loading="lazy"
            />
          </div>
        </TabsContent>
      ))}
      <dl className="nd-readout" data-nd-part="5">
        <div>
          <dt>{copy.story}</dt>
          <dd>{story}</dd>
        </div>
        <div>
          <dt>{copy.globals}</dt>
          <dd>{globals}</dd>
        </div>
        <div>
          <dt>{copy.open}</dt>
          <dd>
            <a className="sb-demo-open" href={`${STORYBOOK}?path=/story/${story}&globals=${globals}`}>
              {copy.inStorybook}
            </a>
          </dd>
        </div>
      </dl>
    </Tabs>
  );
}
