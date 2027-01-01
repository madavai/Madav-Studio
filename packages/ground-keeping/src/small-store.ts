// The small store of a browser, as this part is handed it: texts under names. It may be full, or refused by the browser: then asking for it, reading or writing stops with an error.
// So it is always handed in as a question, and asked inside the very `try` that catches what it says.
export interface SmallStore { getItem(name: string): string | null; setItem(name: string, text: string): void; removeItem(name: string): void }
