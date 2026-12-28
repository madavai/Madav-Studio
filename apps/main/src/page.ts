// What a person opens in a browser: the same example as index.ts, on a page in the House theme.
import { greeting } from '@madav-studio/core';

const root = document.documentElement;

// The theme's light face where the computer or phone is set to light, and its phone setting where a finger is the pointer.
function follow(query: string, set: (on: boolean) => void): void {
  const asked = matchMedia(query);
  set(asked.matches);
  asked.addEventListener('change', () => set(asked.matches));
}
follow('(prefers-color-scheme: light)', (light) => { root.dataset.theme = light ? 'light' : 'dark'; });
follow('(hover: none) and (pointer: coarse)', (phone) => { root.toggleAttribute('data-phone', phone); });

// The title, its last word marked for the accent; the stop after it is not.
const [, before = '', last = '', stop = ''] = /^(.*?)([^\s.]*)(\.?)$/.exec(greeting('')) ?? [];
const accent = document.createElement('em');
accent.textContent = last;
document.querySelector('h1')!.replaceChildren(before, accent, stop);
