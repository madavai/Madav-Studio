// What the old script canvas/model-rounding.js offered, and where each name comes from now. How a chart's description is cleaned stands in the same script: the canvas asks for it
// as it is read, and every downloaded file carries both.
import { fixed, int, n } from '@madav-studio/ground-figures';
import { chartCleaner } from '@madav-studio/ground-values';

export const names = { cutCanvasModelRounding: { chartCleaner, fixed, int, n } };
