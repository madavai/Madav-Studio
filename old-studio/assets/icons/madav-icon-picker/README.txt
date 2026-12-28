MADAV ICON PICKER
A drop-in icon chooser for your HTML studio, in the Madav House theme.

WHAT THE PERSON USING YOUR STUDIO CAN DO
- Search all 2,176 icons by name or meaning (bell, arrow, weather, money ...)
- Pick one, then choose:
    Style    Static or Animated
    Plays    Always, or only On hover (animated icons only)
    Weight   line thickness from 0.5 to 3
    Colour   Match text, eight Madav colours, or any custom colour
- Double-click an icon, or press Add icon, to place it.
- The picker remembers the last style, weight and colour they used.

THE FILES
  madav-icon-picker.js   the picker (about 30 KB)
  madav-icon-data.js     all the icons (1.6 MB, only loaded the first time the picker opens)
  demo.html              a working example; open it in a browser to try everything
  fonts/                 Madav's fonts, used by the demo (your studio may already load them)
  LICENSE.txt            the icon licence; keep it with the files

HOW TO ADD IT TO YOUR STUDIO (for whoever builds the studio)
1. Copy madav-icon-picker.js and madav-icon-data.js into the same folder of your project.
2. Load the picker on your studio page:
     <script src="madav-icon-picker.js"></script>
3. Open it from your own "Add icon" button:
     MadavIconPicker.open().then(function (icon) {
       if (!icon) return;                            // closed without choosing
       canvas.insertAdjacentHTML('beforeend', icon.svg);
     });
4. To let people change an icon already placed:
     MadavIconPicker.edit(svgElement);               // swaps it in place when they press Save icon

WHAT YOU GET BACK
  icon.name       e.g. "bell"
  icon.svg        the finished SVG, ready to place. Its animation is inside it.
  icon.settings   { name, motion, play, weight, color, size } — save this with the design.
                  MadavIconPicker.svg(settings) rebuilds the same SVG later.

OPTIONS
  MadavIconPicker.open({
    value:  { name: 'bell', motion: 'animated', play: 'hover', weight: 2, color: '#06aefe' },  // start from these
    title:  'Choose an icon.',     // dialog title
    button: 'Add icon',            // main button words
    size:   24,                    // width and height written into the SVG
    theme:  'light'                // or 'dark'; by default follows data-theme on <html>
  })
  MadavIconPicker.colors = [ { name: 'Brand red', value: '#e11d48' }, ... ]   // change the swatches

ICON QUALITY
The icons are the original Lucide shapes and the original animations, unchanged and still
vector, so they stay sharp at any size. Only the stroke weight and colour change, and only
when the person chooses to change them.

GOOD TO KNOW
- Animated icons stop moving for anyone who has "reduce motion" turned on.
- Icons placed with "Match text" take the text colour around them.
- Works in any modern browser, with no framework. It also works when the page is opened
  straight from a folder on your computer.
