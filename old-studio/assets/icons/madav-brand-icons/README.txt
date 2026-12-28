NEW ICONS FOR MADAV ICON STUDIO: 5 icons (delta only - nothing here repeats an icon already in the studio)

  review.html               open in a browser: try animated/static, on hover, weight and colour, copy any SVG
  static/                   each icon, still
  animated-loop/            each icon, animating all the time
  animated-on-hover/        each icon, animating while the pointer is over it
  madav-icon-data-delta.js  the same icons in the icon picker's data format
  icon-list.csv             name, category, style, animation, licence and source of each icon
  LICENSES.txt              where each icon comes from (keep it with the icons)

ADD THEM TO THE ICON PICKER
  python icon_studio.py merge --data madav-icon-data.js --delta madav-icon-data-delta.js --out madav-icon-data.js
or load madav-icon-data-delta.js on the page and add, in madav-icon-picker.js right after  DATA = window.MadavIconData;
  if (window.MadavIconDataDelta) DATA.icons = DATA.icons.concat(window.MadavIconDataDelta.icons);

Line icons: weight, colour and animation all work. Filled icons: colour and animation work; weight has no effect on solid shapes.
