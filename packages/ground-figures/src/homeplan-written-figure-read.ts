// A written figure, read: "$1,234.50 M" is { pre: "$", end: 1234.5, dec: 2, sep: true, post: " M" }, with its text as it stood.
export interface WrittenFigure {
  pre: string;         // what stands before its first digit
  end: number;         // the figure itself
  dec: number;         // how many decimals it is written with
  sep: boolean;        // whether commas part its thousands
  post: string;        // what stands after it
  text: string;        // the whole text
}

// null where a text holds no figure.
export function count(text: unknown): WrittenFigure | null {
  const m = /^(\D*?)(\d[\d,]*\.?\d*)([\s\S]*)$/.exec(String(text == null ? '' : text));
  if (!m) return null;
  const end = parseFloat(m[2]!.replace(/,/g, ''));
  if (!isFinite(end)) return null;
  return { pre: m[1]!, end, dec: (m[2]!.split('.')[1] || '').length, sep: m[2]!.indexOf(',') >= 0, post: m[3]!, text: String(text) };
}
