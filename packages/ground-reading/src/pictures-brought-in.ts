// The one rule for a picture brought in: which files are taken, how large one may be, what each place keeps of it, and the words when one is refused.
//   MB, ACCEPT, TAKES       the most a file may be, what a picker offers, the kinds in words
//   kind(file)              "png" | "jpeg" | "webp" | "gif" | "svg" | "" (by its ending, else by its type)
//   why(file)               "" where the file may be read, else the words that refuse it (none chosen, no picture, larger than 20 MB)
//   text(file)              -> a promise of a drawing's or a web page's own text as an address, cleaned by the logo's one rule, which is handed in (`PictureAsk`)
//   BAD, LARGE, OWN, no     the words for a damaged and a too large picture, what an address of a picture's own looks like, a promise that says no in words
//   KEEPS                   what each place keeps:
//     most      the longest side it is drawn at, in points, when it is drawn again (a drawing is drawn at just that)
//     letters   the longest address the place keeps: one within it stays as it is, one beyond it is drawn again, smaller until it fits
//     svg       a drawing stays a drawing where it fits (else it is drawn once, as a picture)
//     moves     a moving picture stays whole and moves; elsewhere it stands still as its first picture
//     big       what is said of a moving one the place cannot keep whole (never made still in silence)
//     square    [side, how far down the cut is taken: 0.5 the middle]: cut to a square of that many points
//     as, q     the form it is written in ("jpeg", "webp") and how finely; none: PNG, and JPEG where that is too long and nothing shows through
//     w, h      a drawing's size on its slide, in points (a slide file's); ground: a colour laid under it
//     cut       [left, top, right, bottom], the parts of it that are cut away before it is kept
// Reading a picture, drawing it again and making it smaller to what a place keeps needs a page, and is not done here.

export interface Brought { name?: string; type?: string; size: number; text(): Promise<string> }      // a file in hand, as far as it is asked here
export interface Keep { most?: number; letters?: number; svg?: 1; moves?: 1; big?: string; square?: [number, number]; as?: string; q?: number; w?: number; h?: number; ground?: string; cut?: number[] }
export interface Logo { why?: string; src?: string; svg?: string }
export interface PictureAsk { logo(): ((text: string) => Logo) | null | undefined }      // the one cleaner of a logo's drawing or page; nothing where it is not there. Asked each time

export function pictureRules(ask: PictureAsk) {
  var MB = 20, MEG = 1048576;
  var ENDS: Record<string, string> = { png: "png", apng: "png", jpg: "jpeg", jpeg: "jpeg", webp: "webp", gif: "gif", svg: "svg" };
  var TAKES = "PNG, JPEG, WebP, GIF or SVG", ACCEPT = ".png,.apng,.jpg,.jpeg,.webp,.gif,.svg,image/png,image/jpeg,image/webp,image/gif,image/svg+xml";
  var BAD = "This picture could not be shown: the file may be damaged.", LARGE = "This picture is too large to keep here. Choose a lighter one.";
  var OWN = /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,/;
  var KEEPS = {
    slide: { most: 1600 },                                            // inside a slide, a dashboard's tile, a shape's fill
    slidelogo: { most: 1600, moves: 1, big: "This animated logo is too large to keep on one slide (500 KB at most). Put it in the theme's Basics, which takes up to 3 MB." },
    theme: { most: 2400, letters: 4200000, svg: 1 },                  // a theme's pictures
    ground: { most: 2400, letters: 7000000, svg: 1 },                 // a theme's background
    band: { most: 2400, letters: 4200000, svg: 1, moves: 1, big: "This moving picture is larger than 3 MB: it is kept whole so that it moves. Choose a lighter one." },      // the band's, and a theme's logos
    icon: { most: 512, letters: 300000 },
    block: { square: [96, 0.5], letters: 60000 },                     // a member of a living block
    file: { most: 2400, moves: 1 },                                   // a slide file's own, as the file has it
    deck: { most: 1280, as: "webp", q: 0.82 }                         // a presentation read into plain slides
  };
  function kind(f: Partial<Brought> | null | undefined): string {
    var n = String(f && f.name || ""), e = /\.([a-z0-9]+)$/i.exec(n), t = String(f && f.type || "").toLowerCase();
    return (e && ENDS[e[1].toLowerCase()]) || { "image/png": "png", "image/apng": "png", "image/jpeg": "jpeg", "image/jpg": "jpeg", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg" }[t] || "";
  }
  function heavy(f: Partial<Brought>): string { return f.size! > MB * MEG ? "This file is larger than " + MB + " MB. Choose a lighter one." : ""; }
  function why(f: Partial<Brought> | null | undefined): string { return !f ? "Choose a picture." : !kind(f) ? "This file does not fit here. This place takes: " + TAKES + "." : heavy(f); }
  function no(words: string): Promise<never> { return Promise.reject(new Error(words)); }
  // a drawing or a web page that holds a logo -> its picture's address, cleaned
  function text(f: Brought): Promise<string> {
    var page = /\.html?$/i.test(f && f.name || ""), w = f ? heavy(f) : "Choose a picture."; if (w) return no(w);
    return f.text().then(function (t) {
      var F = ask.logo(), r: any = F ? F(t) : { why: "This page could not be read." };
      if (r.why) throw new Error(page || !/holds no drawing/.test(r.why) ? r.why : "This file is not an SVG drawing.");
      var src = r.src || "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg)));
      if (!OWN.test(src)) throw new Error("This page could not be read as a logo.");
      return src;
    });
  }
  return { MB: MB, ACCEPT: ACCEPT, TAKES: TAKES, KEEPS: KEEPS, BAD: BAD, LARGE: LARGE, OWN: OWN, kind: kind, why: why, no: no, text: text };
}
