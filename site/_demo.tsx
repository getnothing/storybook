// The home's live demo: real stories of the published Storybook, framed, with its theme and mode globals.
import { Button, Switch, Tabs, TabsContent, TabsList, TabsTrigger } from '@getnothing/ui';
import { useEffect, useState } from 'react';

import './_demo.css';

const STORYBOOK = 'https://getnothing.github.io/ui/storybook/';
const STORIES = [
  { id: 'components-button--variants', name: 'Button' },
  { id: 'components-tabs--variants', name: 'Tabs' },
  { id: 'components-badge--variants', name: 'Badge' },
  { id: 'components-switch--default', name: 'Switch' },
  { id: 'components-input--default', name: 'Input' },
] as const;
const THEMES = ['neutral', 'site', 'editorial', 'neo-brutalist'] as const;

export default function Demo() {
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
        <TabsList aria-label="Story">
          {STORIES.map((entry) => (
            <TabsTrigger key={entry.id} value={entry.id}>
              {entry.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <div className="sb-demo-globals">
        <div data-nd-part="2" className="sb-demo-themes" role="group" aria-label="Theme">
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
          <label htmlFor="sb-demo-dark">Dark</label>
        </div>
      </div>
      {STORIES.map((entry) => (
        <TabsContent key={entry.id} value={entry.id}>
          <div data-nd-part="4" className="sb-demo-stage">
            <iframe
              title={`${entry.name} story, ${theme} theme, ${dark ? 'dark' : 'light'} mode`}
              src={`${STORYBOOK}iframe.html?id=${entry.id}&viewMode=story&globals=${globals}`}
              loading="lazy"
            />
          </div>
        </TabsContent>
      ))}
      <dl className="nd-readout" data-nd-part="5">
        <div>
          <dt>Story</dt>
          <dd>{story}</dd>
        </div>
        <div>
          <dt>Globals</dt>
          <dd>{globals}</dd>
        </div>
        <div>
          <dt>Open</dt>
          <dd>
            <a className="sb-demo-open" href={`${STORYBOOK}?path=/story/${story}&globals=${globals}`}>
              in Storybook
            </a>
          </dd>
        </div>
      </dl>
    </Tabs>
  );
}
