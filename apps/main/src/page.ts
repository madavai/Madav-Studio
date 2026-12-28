// What a person opens in a browser: the same example as index.ts, on a page.
import { greeting } from '@madav-studio/core';

document.querySelector('h1')!.textContent = greeting('');
