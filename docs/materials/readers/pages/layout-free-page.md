# layout-free-page: what it must do

## Read from
- Day: 27 December 2026. The old Studio's commit: 220bd77.
- Rules: `.claude/rules/canvas.md`, `.claude/rules/editor.md`, `docs/reference/canvas.md`, `docs/reference/editor.md`, `docs/canvas-contract.md`.
- Code, in excerpts: `templates/canvas/` (guides, model, objects), `templates/editor/` (gestures, steps, typing, insert, drawing), `templates/layouts.js` through its rules.
- Lists: `docs/briefs/PN1-list.json` (panel "Several things" and the card Arrange), `tests/points.json` (open faults), `docs/plan-next.md`, `templates/register.json`.
- Checks whose cases were used: `tools/check-canvas.mjs`, `tools/check-layouts.mjs`. The script `tools/points-list.py` named in the brief does not exist; the list was read directly.

## What a person can do

The free page is a slide. Things lie on it at any place, over one another if wished. A place is measured in inches from the top left corner. A slide is 10 by 5.625 inches (wide shape) or 10 by 7.5 (the 4:3 shape).

### Card 111, a free page
- **Place a thing by a click.** Pick a tool, click the slide: the thing stands there at its own usual size and is chosen.
- **Place a thing by drawing.** Pick a tool, press and drag: a dashed frame shows the place, its size is written beside the pointer. Let go: the thing stands there.
- **Press the tool a second time.** The thing goes to the first free place by itself.
- **Choose.** A click chooses a thing. It gets a frame with eight handles and one handle above it that turns it. The right panel shows its cards.
- **Choose several.** Shift and a click adds a thing or takes it out. A drag over empty slide draws a box; every thing wholly inside it is chosen. Ctrl+A chooses every thing of the slide.
- **Move.** Drag a thing by its body. X and Y are written beside the pointer. The arrow keys move it too.
- **Size.** Drag one of the eight handles. The side across stays where it is. Width and height are written beside the pointer.
- **Turn.** Drag the turning handle. The angle is written beside the pointer.
- **Type exact numbers.** The card "Size and position" has Position, Size, Scale (in per cent of the size it had when chosen), "Keep its shape" and Rotate.
- **Order.** The card Arrange has Bring to front, Send to back, Bring forward, Send backward. The same stand on keys.
- **Copy.** Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D (duplicate). Ctrl held while a drag ends leaves a copy there and the first thing goes back.
- **Right click.** A menu opens where the pointer is: Cut, Copy, Paste, Duplicate, Bring to front, Send to back, Group, Ungroup, Copy the look, Change shape and Edit points (one shape), Merge shapes (several), Remove. Each shows its key. What cannot act is grey.
- **See the list of everything.** A button at the top opens a list, the thing in front first. Each row has an icon and a name. A click chooses. The eye hides or shows. A drag of a row changes the order. A double click or F2 renames.
- **Hide a thing.** With the eye. It is then left out where the slide is read, presented and written to a file.

### Card 112, groups, lining up and guides
- **Group.** Choose two or more things, press Ctrl+G or Group. From then on a click on one chooses all; they move, size and order as one.
- **Work inside a group.** Click the group, then click one member again: that member alone is chosen. A press on another member stays inside the group. A press anywhere else leaves it.
- **Ungroup.** Ctrl+Shift+G or Ungroup.
- **Follow guides.** While a thing is moved or sized, thin lines appear when an edge or the middle meets an edge or the middle of another thing, of the slide, or of the slide's place for content. The thing holds there.
- **Even spacing.** While a thing is moved, two arrows appear when it stands evenly spaced with two others in the same row or column.
- **Same size.** While a thing is sized, it holds at the width or height of another thing, and both are marked.
- **Align.** The card Arrange: Left, Centre, Right, Top, Middle, Bottom. One thing lines up with the slide. Several line up with one another.
- **Distribute.** Across or Down, for three things or more: the gaps between them become equal.
- **Rulers and a grid.** Both can be switched on and off. The corner where the rulers meet opens a small menu: Rulers on or off, and Units (Inches, Centimetres, Points).
- **Columns.** Four small pictures put what stands on the slide in one, two or three columns, or one large thing with the rest beside it.
- **A slide layout.** New slide and "Change this slide" offer eight layouts: Title and text, Two columns, Title and chart, Chart and text, Three figures, Picture and text, Section title, Blank.

## The rules

### Place and size
- A place and a size are kept to a hundredth of an inch. A turn is kept in degrees.
- Where nothing is near, a thing moved or sized by hand goes to the step of the unit in use: a tenth of an inch, two millimetres, or 6 points.
- A place may be outside the slide. By hand, a thing's MIDDLE never leaves the slide. The title, the subtitle, the page number and the place for content stay wholly inside.
- Every kind has a least size: a shape, a text, a picture and an icon 0.05 by 0.05 inch; a logo box 0.3 by 0.1; a table 0.5 by 0.2; a chart 1 by 0.6; a live object 0.5 by 0.3; the strip of steps 1 by 0.2. The most is 60 inches.
- Usual sizes when placed by a click: a shape 1.2 by 1.2; an arrow or a callout 1.6 by 1; a bracket 0.4 by 1.4; a line 2 long; a bending line 1.6 by 0.8; an icon 0.6 by 0.6; a logo box 1.2 by 0.4; a chart 6 by 3.2.
- A slide holds up to 80 things. The 81st is refused: "A page holds up to 80 things." Also at most 8 logos, 6 controllers, 6 living blocks and one strip of steps.
- Pictures and logos keep their shape when sized (the switch "Keep its shape" is on). Any thing keeps it while Shift is held on a corner.

### Keys (they act on the slide only while no field is typed in and no window is open)
| Key | What it does |
|---|---|
| Arrows | Move by the unit's step (a tenth of an inch) |
| Alt and an arrow | Move by a hundredth of an inch |
| Shift and an arrow | Size by the same step: right wider, left narrower, down higher, up lower |
| Delete, Backspace | Remove what is chosen |
| Ctrl+A | Choose every thing of the slide |
| Ctrl+C, X, V, D | Copy, cut, paste, duplicate |
| Ctrl+G, Ctrl+Shift+G | Group, ungroup |
| Ctrl+] and Ctrl+[ | One place forward, one place backward |
| Ctrl+Shift+] and [ | To the front, to the back |
| Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z | Undo, Redo |
| Enter, F2 | Type the words of the text or shape chosen |
| Escape | Lets go of one thing at a time: an open menu, then a look in hand, cropping, a tool, a step in hand, and last what is chosen |

On a Mac the Command key does what Ctrl does.

### Lining up
- "Near" is six pixels on the screen, whatever the zoom.
- Three lines of the moved box count on each axis: left, middle, right (and top, middle, foot). They are compared with the same three of every other thing, of the slide and of the place for content.
- Across and down are decided each by itself.
- On each axis the nearest wins. At the same distance a line wins over a gap or a size. A guide wins over the step.
- Even spacing counts only things in the same row (for a move across) or the same column (for a move down). The thing may stand between two, or as far from the nearest as that one stands from the next.
- A turned thing counts by the upright box round it. While a turned thing is sized, only sizes are matched, not lines.
- Several things, or a group, count as one box.
- Alt switches all of it off while held. The arrow keys never snap.
- The lines and arrows show only while something is held. Nothing of them is kept.
- One rule answers for every place where boxes are laid by hand, so a dashboard lines up the same way.

### Sizing and turning
- A thing alone is sized in its own turned frame; the side across stays where it stood.
- Several things, or a group, are sized as one box, each in proportion.
- A turn goes by whole degrees. With Shift it goes by 15 degrees.
- With Shift a drag stays level or upright, whichever the pointer is nearer.

### Order and theme
- Order is one list from back to front. A newer thing stands in front.
- The parts that come from the slide's design (its title, page number, logo, decoration) always lie under the slide's own things. They can be moved, sized, dressed or taken off on this slide alone, and given back with "As the theme has it". They are never copied, grouped or put in another order: "A part of the theme is not copied: it is moved, changed or taken off on this slide." and "A part of the theme stays under the slide's own things."

### Groups
- A thing is in one group at most. There is no group inside a group: grouping again makes one new group of all.
- The strip of steps is never grouped: "The step strip stands by itself: it is not grouped."
- Opening a presentation file keeps its groups.

### Copy and paste
- A duplicate stands 0.2 inch to the right and down. A second paste of the same copy stands another 0.2 inch further.
- Pasted from the right-click menu it stands where the menu was opened.
- Pasting on another slide did not work in the old Studio (see the known faults), so it has no rule for the place there.
- Copied together, a line stays joined to the copies, a click acts on the copies, a thing follows the copy of its controller.

### Undo and keeping
- Every act is one step of Undo. A drag is one step, however long. Arrow keys pressed quickly one after another are one step. Fifty steps are held.
- A change is saved by itself about half a second later.

### Names and hidden things
- A thing's own name is one line, 60 letters at most. With none, its first words are its name, else its kind.
- A hidden thing cannot be chosen: "A hidden thing is not chosen: show it with its eye first." "Show all" stands at the foot of the list.

### Slide layouts
- A layout only gives places. The theme gives sizes, fonts and colours.
- An empty place shows only on the editing screen ("Add a text", "Add a chart", "Add a picture"). It is never read, presented, printed or written to a file.
- Changing the layout moves things into the new places: title to title, charts to charts, pictures to pictures, texts to texts. Words, looks and data stay. What finds no place stays where it was if it covers nothing, else it goes in a row at the slide's foot, and this is said in words. One step of Undo.
- Every change of layout starts from where the things stood first, so nothing gets smaller from one change to the next.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| A thing is dragged far off the slide | It stops when its middle reaches the slide's edge |
| A place or size that is no number arrives from a file | That thing is left out; the rest opens; no error on the screen |
| A value beyond its limit arrives | It is brought to the nearest allowed value |
| A size typed below the least | The least size is taken |
| A wrong figure typed in a field | The field shows it as wrong and gives the old value back on Escape |
| A size handle dragged past the opposite side | The thing stops at its least size; it does not turn over |
| A press that moves less than 3 pixels | It is a click, not a drag |
| Two things in the same place | The one in front is pressed; the list of everything reaches the other |
| One of several chosen things is pressed and dragged | All of them move together |
| One of several chosen things is only clicked | That one alone is chosen |
| Align with nothing chosen | The buttons are grey |
| Distribute with one or two things | The buttons are grey |
| Distribute things wider than the space | They overlap evenly; the first and the last stay |
| Two lines are equally near | The nearer wins; at the same distance a line wins over a gap |
| The slide is zoomed far out | "Near" is still six pixels on the screen, so more inches |
| Undo after a wrong drag | The whole drag is taken back in one press |
| A group with one member hidden | The group moves whole; the hidden member goes along |
| All members of a group but one removed | The one left behaves as a single thing |
| A joined line among the things moved | It follows its things (see object-shape) |
| A joined line alone, arrow keys | It is not moved: "This line is joined: drag it, or one of its ends, to free it." |
| The 81st thing | Refused in words, nothing is placed |
| Very many things on one slide | Only the thing changed is drawn again, not the whole slide |
| On a phone or a tablet | One finger chooses and drags. The top line keeps Back, the name, Undo, Redo, Properties, a three-dot button and Done. The panel is a low sheet, a third of the screen, pulled up when wanted |
| By the keys alone | Tab goes from thing to thing and chooses it; arrows, Enter, Delete and Escape act as above |
| The rulers are switched off | The corner stays, so they can be put back; the slide does not move |
| Another unit is chosen | Rulers, fields, the step and the figure beside the pointer change; what is kept does not |
| Ctrl+A while a text is typed | The words of that text are chosen |
| Ctrl+A with the focus on the panel | The slide's things are chosen, never the app's own words |
| A slide wears another theme | The slide's own things keep their looks and are moved into the new theme's place for content, never made larger |
| A capability is switched off in Admin Control | What was made stays and can be moved, sized, ordered and removed; its cards give way to one that says so |

## Known faults of the old Studio: do not copy
- **A thing cut on one slide could not be pasted on another slide of the same presentation**; nothing was said and the thing was lost. Right: it can be pasted on any slide of the presentation, and a cut is never lost.
- **Undo was gone after another slide was opened.** Right: come back and Undo still goes back one step at a time, the last act first.
- **Cut, then Paste on the same slide put the thing 0.2 inch away.** Right: after a cut it stands where it stood.
- **Duplicate a slide from the top line made no step of Undo.** Right: Undo takes the copy away again.
- **A second, third and fourth chart stood exactly on the first.** Right: a new thing finds a free place, or stands a little aside.
- **A thing made just before a reload was lost**, because saving waited half a second. Right: what was made is kept, also when the page is closed at once.
- **Ctrl+A in the show and in a downloaded page marked every word blue.** Right: nothing is marked.
- **Several texts chosen had no card for font, size and colour.** Right: one card Text, with Mixed where they differ, one Undo.
- **A table left over after a change of layout lay over the page number.** Right: it stays clear of the foot, or the line says it does not.
- **Ctrl+L, E, R, Ctrl+M did nothing.** The owner wants: text left, middle, right, and a new slide.

## For each card

### Card 111. A free page
Ifs and buts, proposed:
- a thing is dragged off the slide: its middle stops at the slide's edge (from the old Studio)
- a thing is sized below what can be seen: it stops at its least size (from the old Studio)
- the 81st thing is placed: refused with "A page holds up to 80 things." (from the old Studio)
- a thing lies wholly behind another: the list of everything chooses it (from the old Studio)
- a hidden thing: it is left out when read, presented, printed and in every file (from the old Studio)
- a part of the theme is moved: only this slide changes, and "As the theme has it" gives it back (from the old Studio)
- the thing is cut and the slide is left: it can still be pasted on any slide (not there: the owner decides)
- a thing is locked so that it cannot be moved by accident: only "Keep its shape" exists (not there: the owner decides)

### Card 112. Groups, lining up and guides
Ifs and buts, proposed:
- one member of a group is to be changed: click the group, then the member (from the old Studio)
- a group is put into another group: it becomes one flat group (from the old Studio)
- a guide is in the way: Alt held moves freely, a hundredth of an inch at a time (from the old Studio)
- a turned thing is lined up: the upright box round it counts (from the old Studio)
- one thing is aligned: it lines up with the slide; several line up with one another (from the old Studio)
- fewer than three things are distributed: the button is grey (from the old Studio)
- a line of one's own is to be drawn across the slide as a lasting guide: only rulers, a grid and guides while dragging exist (not there: the owner decides)

## Not found
- Lasting guide lines that a person places by hand. Only the lines that show while dragging exist.
- A lock that stops a thing from being moved. The switch "Keep its shape" only keeps width to height.
- A group inside a group.
- A two-finger gesture on a phone for sizing or turning. The old notes say several drags were never tried with a finger.
- Test data for groups. The cases here cover lining up (`lining-up.json`, 21) and arranging, order and keys (`arranging.json`, 29). The latter were worked out from the rule as read, not taken from a test file.
