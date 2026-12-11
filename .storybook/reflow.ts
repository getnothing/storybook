/**
 * Reflow checks run after every story (WCAG 1.4.4 resize text, 1.4.10 reflow). Vitest runs the stories on a desktop
 * window, at 320×256 CSS px (400 % zoom of 1280×1024) and at 640×400 CSS px with a device pixel ratio of 2 (200 % zoom
 * of 1280×800); see vitest.config.ts. Layout assertions only, no screenshot comparison (maintainer decision, UIL-124).
 *
 * Two checks:
 * - the page never scrolls horizontally;
 * - every action (link, button, field, focusable element) can be brought into view and is the element a click at its
 *   centre lands on (at the centre of one of its line boxes, for a link that wraps). Actions hidden from users (aria-hidden, inert, `tabindex="-1"`, visually hidden, no box) are
 *   skipped. An action inside a floating layer (`position: fixed`: popover, tooltip, dialog) is checked with its anchor
 *   in view, since the layer follows it. Being covered by another floating layer does not count: one open overlay
 *   covering the page is expected, and static showcases open several at once.
 *
 * Opt-outs, each with its reason in a comment:
 * - `parameters: { reflow: { disable: true } }` skips the checks: content that needs two dimensions to be understood
 *   (a data table, a code block) may scroll horizontally inside its own region;
 * - `parameters: { reflow: { knownIssue: 'UIL-123' } }` reports the failures as warnings until the bug is fixed.
 */

export interface ReflowParameters {
  /** Skip every reflow check for this story. */
  disable?: boolean;
  /** The task of a known, reported failure: failures are logged as warnings instead of failing the story. */
  knownIssue?: string;
}

/** Everything a keyboard or pointer user acts on. Hidden, inert and `tabindex="-1"` elements are filtered later. */
const ACTIONS = [
  'a[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'summary',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[tabindex]',
].join(',');

const nextFrames = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

/** Lets running animations (dialog entrance, popover slide) settle: getBoundingClientRect includes transforms. */
async function settleAnimations() {
  const finite = document
    .getAnimations()
    .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity);
  await Promise.allSettled(finite.map((animation) => animation.finished));
}

function isHiddenFromUsers(element: Element) {
  if (element.closest('[aria-hidden="true"], [inert]')) return true;
  if (element.getAttribute('tabindex') === '-1') return true;
  if (element.getClientRects().length === 0) return true;
  const style = getComputedStyle(element);
  if (style.visibility === 'hidden' || style.pointerEvents === 'none') return true;
  // Visually hidden on purpose (VisuallyHidden, skip links before focus): a 1 px clip.
  const rect = element.getBoundingClientRect();
  return rect.width <= 1 && rect.height <= 1;
}

/** The closest floating layer holding the element (itself included): an ancestor with `position: fixed`. */
function floatingLayer(element: Element): Element | null {
  for (let node: Element | null = element; node; node = node.parentElement) {
    if (getComputedStyle(node).position === 'fixed') return node;
  }
  return null;
}

/** The element a floating layer is anchored to: the trigger that controls it or is described by it. */
function anchorOf(layer: Element): Element | null {
  if (!layer.id) return null;
  const id = CSS.escape(layer.id);
  const candidates = document.querySelectorAll(`[aria-controls~="${id}"], [aria-describedby~="${id}"]`);
  return [...candidates].find((candidate) => !layer.contains(candidate)) ?? null;
}

/** Ancestors the user cannot scroll by hand: `overflow: hidden | clip`. Focus can scroll them; a pointer cannot. */
function clippingAncestors(element: Element) {
  const result: Element[] = [];
  for (let node = element.parentElement; node; node = node.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(node);
    if (/hidden|clip/.test(overflowX) || /hidden|clip/.test(overflowY)) result.push(node);
  }
  return result;
}

function label(element: Element) {
  const labels =
    element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLButtonElement
      ? element.labels
      : null;
  const name = element.getAttribute('aria-label') ?? labels?.[0]?.textContent ?? element.textContent;
  const id = element.id ? `#${element.id}` : '';
  return `<${element.tagName.toLowerCase()}${id}> "${name.trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
}

function outsideViewport(element: Element): string | null {
  const rect = element.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  if (x >= 0 && y >= 0 && x <= clientWidth && y <= clientHeight) return null;
  return `its centre (${Math.round(x)}, ${Math.round(y)}) stays outside the ${clientWidth}×${clientHeight} viewport`;
}

/** Returns why the action cannot be brought into view and hit, or null when it can. */
async function unreachableReason(element: HTMLElement): Promise<string | null> {
  const layer = floatingLayer(element);
  const clippers = clippingAncestors(element);
  const before = clippers.map((node) => ({ node, left: node.scrollLeft, top: node.scrollTop }));
  try {
    let outside: string | null = 'not checked';
    if (layer) {
      // An anchored layer follows its anchor (on the next frames): the page scrolls the anchor into view, and only
      // the layer's own scroll containers bring the action into view.
      anchorOf(layer)?.scrollIntoView({ block: 'center', inline: 'center' });
      await nextFrames();
      element.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' } as ScrollIntoViewOptions);
      outside = outsideViewport(element);
    }
    if (outside) {
      // In flow, or a layer whose containing block scrolls with the page (a transformed ancestor).
      element.scrollIntoView({ block: 'center', inline: 'center' });
      if (layer) await nextFrames();
      outside = outsideViewport(element);
    }
    // Bringing it into view needed a container the user cannot scroll: it is clipped for pointer users.
    const clipper = before.find(({ node, left, top }) => node.scrollLeft !== left || node.scrollTop !== top);
    if (clipper) return `clipped by an overflow: hidden ancestor (${label(clipper.node)})`;
    if (outside) return outside;
    // An inline action that wraps (a link in running text) has one box per line: the centre of its bounding box can
    // fall between them, on the text around it. It is reachable when a click at the centre of any box lands on it.
    const hits = [...element.getClientRects()]
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2))
      .filter((hit) => hit !== null);
    if (hits.length === 0) return 'nothing is hit at its centre';
    for (const hit of hits) {
      // The action itself, one of its parts, or the <label> that forwards the click to it.
      if (element.contains(hit) || (hit instanceof HTMLLabelElement && hit.control === element)) return null;
      const hitLayer = floatingLayer(hit);
      if (hitLayer && hitLayer !== layer) return null;
    }
    return `covered by ${label(hits[0]!)}`;
  } finally {
    for (const { node, left, top } of before) node.scrollTo(left, top);
  }
}

/** Fails the story with every reflow failure, in one readable report. */
export async function assertReflow({ reflow: parameters }: { reflow?: ReflowParameters }) {
  if (parameters?.disable) return;
  await settleAnimations();
  const failures: string[] = [];
  const { scrollWidth, clientWidth } = document.documentElement;
  if (scrollWidth > clientWidth) {
    failures.push(`the page scrolls horizontally: ${scrollWidth}px of content in a ${clientWidth}px viewport`);
  }
  const scroll = [window.scrollX, window.scrollY] as const;
  for (const element of document.body.querySelectorAll<HTMLElement>(ACTIONS)) {
    if (isHiddenFromUsers(element)) continue;
    const reason = await unreachableReason(element);
    if (reason) failures.push(`${label(element)} is unreachable: ${reason}`);
  }
  window.scrollTo(scroll[0], scroll[1]);
  if (failures.length === 0) return;
  const viewport = `${document.documentElement.clientWidth}×${document.documentElement.clientHeight}`;
  const report = `Reflow at ${viewport} CSS px (device pixel ratio ${window.devicePixelRatio}):\n- ${failures.join('\n- ')}`;
  if (parameters?.knownIssue) {
    console.warn(`Known issue ${parameters.knownIssue}. ${report}`);
    return;
  }
  throw new Error(report);
}
