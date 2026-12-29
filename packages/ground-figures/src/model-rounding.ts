// Numbers as Python writes them. "%.3f" and round(x, n) round the exact value of the number, a tie to the even digit; toFixed gives the exact digits.

// x to nd decimals. What is no finite number is said as it is: "NaN", "Infinity".
export function fixed(x: number, nd: number): string {
  if (!isFinite(x)) return String(x);
  const neg = x < 0, s = Math.abs(x).toFixed(Math.min(100, nd + 60)), dot = s.indexOf('.'), whole = s.slice(0, dot), frac = s.slice(dot + 1);
  const keep = frac.slice(0, nd), rest = frac.slice(nd);
  let up: boolean;
  if (rest.charAt(0) > '5') up = true;
  else if (rest.charAt(0) < '5') up = false;
  else if (/[1-9]/.test(rest.slice(1))) up = true;
  else { const last = nd ? keep.charAt(nd - 1) : whole.charAt(whole.length - 1); up = (+last) % 2 === 1; }
  const digits = (whole + keep).split('').map(Number);
  if (up) { let i = digits.length - 1; while (i >= 0) { if (digits[i] === 9) { digits[i] = 0; i--; } else { digits[i]!++; break; } } if (i < 0) digits.unshift(1); }
  const str = digits.join(''), w = str.slice(0, str.length - nd).replace(/^0+(?=\d)/, '') || '0', f = nd ? str.slice(str.length - nd) : '';
  const out = w + (nd ? '.' + f : '');
  return neg && /[1-9]/.test(out) ? '-' + out : out;
}

// To three decimals at most, without the noughts at its end, and never "-0".
export function n(v: number): string {
  const s = fixed(v, 3).replace(/0+$/, '').replace(/\.$/, '');
  return s === '' || s === '-0' ? '0' : s;
}

// The whole number a text begins with. A text that begins with none is an error.
export function int(v: string | number): number {
  const k = parseInt(v as string, 10);
  if (isNaN(k)) throw new Error('not a number: ' + v);
  return k;
}
