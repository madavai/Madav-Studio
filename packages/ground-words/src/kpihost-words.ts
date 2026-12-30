// The person's own words in the data of a page: its title, its columns' names and their members, its measures and the units made of them. The app's
// list of words leaves each of them as it is written.
export interface OwnColumn { readonly key: string; readonly label?: unknown; readonly many?: unknown }
export interface OwnMeasure { readonly label?: unknown; readonly one?: unknown; readonly many?: unknown; readonly things?: unknown }
export interface OwnData {
  readonly title?: unknown;
  readonly DIMS: readonly OwnColumn[];
  readonly names: (key: string) => readonly unknown[] | null | undefined;      // a column's members
  readonly measures: Readonly<Record<string, OwnMeasure>>;
}

// `day`: the column of days by its own name, where a person named it otherwise than Month. `word`: how a name reads inside a sentence.
export function ownWords(o: OwnData, day: string | null | undefined, word: (name: unknown) => string): Set<string> {
  const W = new Set<string>();
  const put = (s: unknown): void => { if (s != null && s !== '') W.add(String(s)); };
  const lab = (l: unknown): void => { put(l); put(word(l)); };
  put(o.title);
  o.DIMS.forEach((d) => { lab(d.label); put(d.many); (o.names(d.key) || []).forEach((s) => put(s)); });
  Object.keys(o.measures).forEach((k) => {
    const m = o.measures[k]!;
    if (k === 'rows' && !m.things) return;      // the rows themselves are the app's word, but where they are things a person named
    lab(m.label); put(m.one); put(m.many);
  });
  if (day && !/^month$/i.test(day)) lab(day);
  return W;
}
