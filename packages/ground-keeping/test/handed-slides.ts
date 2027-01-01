// The two pieces of a person's slides as a page makes them, its things handed in as plain as they can be: for the stories of `old/slides.json` and the tests of these two alone.
import { slidesKept, tabsJoined, type SlidesDoc, type SlidesHeld } from '../src/index.ts';
import { type Page } from './handed.ts';

// A presentation as plain as it can be: the canvas's own cleaner stands in another file.
export const cleanSlides = (d: unknown): SlidesDoc | null => { const o = d as SlidesDoc | null; return o && typeof o === 'object' && o.v === 1 && o.slides && typeof o.slides === 'object' ? { v: 1, slides: { ...o.slides } } : null; };
export const slidePieces: Record<string, (p: Page) => Record<string, unknown>> = {
  slides: () => {
    const set = slidesKept({ clean: cleanSlides });
    return { ...set, from: (held: SlidesHeld, journal: string | null) => { const known = { stored: {}, pics: {}, sure: {} }; return [set.from(held, journal, known), known]; } };      // what it writes into the records it is handed is told too
  },
  tabs: (p) => tabsJoined({ said: p.told('said') }),
};
