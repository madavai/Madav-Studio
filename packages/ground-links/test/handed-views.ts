// What the rules of a link to a view and of "See the detail" are handed in the tests: a filter's cleaner and a rule's mark of plain values, and this part's own code of an address, as the page hands it in. `heard` notes each asking in its order.
import { baseOf, chartViews, pack, unpack, viewLinks, type ChartViewsAsk, type ShownView, type ViewLinksAsk } from '../src/index.ts';

export const isRule = (v: unknown): boolean => !!v && typeof v === 'object' && !Array.isArray(v);
export const filter = (v: unknown): unknown => (Array.isArray(v) ? v.map(String) : isRule(v) ? v : null);

// `anywhere: false`: a page that has not got that home, as a downloaded presentation
export function links(on: { anywhere?: boolean } = {}) {
  const heard: string[] = [];
  const ask: ViewLinksAsk = { filter: (v) => { heard.push('filter'); return filter(v); }, anywhere: () => { heard.push('anywhere'); return on.anywhere === false ? null : { pack, unpack, baseOf }; } };
  const made = viewLinks(ask); return { ...made, heard, on };
}
// `row`: what the switchboard has of "See the detail" (nothing: no such row); `core: false`: no switchboard; `keeps`: the rule of who keeps views is there
export function charts(on: { row?: unknown; allowed?: unknown; core?: boolean; keeps?: (f: unknown) => ShownView | null } = {}) {
  const heard: string[] = [];
  const ask: ChartViewsAsk = {
    fOf: () => { heard.push('fOf'); return on.keeps; }, rule: (v) => { heard.push('rule'); return isRule(v); },
    core: () => { heard.push('core'); return on.core === false ? null : { row: (id) => { heard.push(`row ${id}`); return 'row' in on ? on.row : {}; }, surface: (where) => { heard.push(`surface ${String(where)}`); return `<${String(where)}>`; }, allowed: (id, surface) => { heard.push(`allowed ${id} ${String(surface)}`); return 'allowed' in on ? on.allowed : 'yes'; } }; },
  };
  const made = chartViews(ask); return { view: made.view, heard, made, on };
}
