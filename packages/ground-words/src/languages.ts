// The three languages the app speaks. Types alone: nothing of this file stands in a made script.
export type Lang = 'en' | 'fr' | 'es';
export type Said = readonly [en: string, fr: string, es: string];
// A sentence with a name, a figure or a date in it: how it reads in English, then in French and in Spanish. "m": its names of
// months are said too; "own": what stands in it is a name a person gave, and stays as it is written.
export type Frame = readonly [pattern: RegExp, said: readonly [fr: string, es: string], kind?: 'm' | 'own'];
