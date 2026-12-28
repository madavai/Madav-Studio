# tool-panel: what it must do

## Read from
- Day: 27 December 2026. Commit of the old Studio: 220bd77.
- templates/panel.js; templates/shell/head.js (the side panel's width, the phone rule); templates/shell.css (the panel's place on a phone); tools/check-panel.mjs; docs/briefs/PN1-list.json and PN1-list.md; docs/briefs/PV1.md and PV2.md; .claude/rules/ui.md, editor.md, data-sheet.md, everywhere.md; docs/reference/ui.md and house-principles.md; templates/help/manual.json; tests/points.json; docs/plan-next.md.

## What a person can do

### The panel as a whole
- Choose a thing (a cell, a text, a chart, a picture, nothing at all). A panel stands at the right of the page and shows the options of that thing. Choose another kind of thing: the panel shows that thing's options.
- Read the panel's head: one row, about 48 high. At the left the thing's icon, its name and where it stands ("On this slide"). At the right quick actions as icons (Copy the look, Duplicate, Delete) and a cross.
- Press the cross: the panel goes. A button at the end of the page's top line brings it back.
- Drag the panel's left edge: it gets wider, up to half the window; the page beside it makes room. It never gets narrower than its first width (380). A double click gives the first width back. Each kind of side panel keeps its own width on this device.
- Work beside it: a press on the page does not shut the panel. It is a work panel, not a menu.

### The cards
- See the options in cards. A card's head shows its icon, its name and, in a few quiet words, what is set now ("Solid · 1 pt"). So a folded card still says its value.
- Press a card's head: the card opens or folds to that one line. The app remembers this for that kind of panel on this device, and opens the next one the same way.
- Some heads carry a little more: a count ("3 steps"); a round + to add one (an effect); a chip that gives the whole card's values back to what they follow; a small "i" with an explanation when pointed at.

### The rows: every kind of control
| Kind | What the person does and sees |
|---|---|
| Text | Types words. The field grows until every word is seen. Enter ends a one-line text. |
| Number | Types a figure, or presses minus at its left or plus at its right. Holding a button repeats the step. The unit stands once, in the row's name: "Width (pt)". |
| Two numbers on one line | Two figures with a letter in each (W, H). A lock beside the name keeps the shape's proportions. |
| Short choice | Two to six buttons in one row, the chosen one lit. |
| Picture tiles | A grid of tiles: an icon over one or two words. One is chosen, or several are on, or each just acts once. |
| Sample tiles | A grid where each tile shows the person's own figure written in that form, over the form's name. |
| On or off, several | A row of small buttons (bold, italic, underline), each lit while on. |
| Switch | Words at the left, a switch at the right. A press anywhere on the row flips it. |
| Colour | One round swatch in the colour in force. A press opens the one Colours window. In the newer form the theme's colours stand in a row and the last circle opens that window. |
| Font | A button written in its own font. It opens the one font list: house fonts first, then the device's. |
| Slider | A slider with the figure in a number field beside it. The two always agree. |
| File or picture | With no file: one button with an upload icon. With a file: its small picture, its name, "Upload another file" and "Remove it". A file dropped on it is taken. |
| Button | One act, in words. A risky one asks for a second click on the same button. |
| Word buttons | A small grid of acts in words (Order, Align, Distribute, Group). |
| Turn | Degrees, plus three buttons: Turn a quarter, Flip across, Flip up and down. |
| Colour blend | A bar with a handle for each colour. Press the bar to add one, drag a handle, press Delete to take it off. Beside it the chosen handle's colour, place and transparency. |
| Boxes for fields | Boxes into which fields are dragged (used by the pivot table and charts). |

- A row that differs from what it follows shows a small round arrow at its name: "Changed: back to the value it follows". One press gives the value back, and the arrow goes.

### Help in the panel (built for the table's panel only)
- Choose figures: the card Number opens by itself, and a line says why ("Number is open because you chose figures."). Words open Look; a whole row or column opens Rows and columns; an empty cell beside figures opens Formula with a sum proposed.
- See "Used lately": the last five choices of look as small chips. One press puts one on what is chosen now.
- Press the magnifier in the head, "Find a setting", and type a word ("border"). The rows that fit are listed with their card's name. A press opens the card, brings the row into view and lights it for a moment. Escape gives the panel back.

## The rules

### One panel
- There is one right panel and one builder of it. A thing hands over a list of cards and rows; it never draws a row itself. A window that needs a name with a choice beside it uses the same rows, with no card round them.
- The old Studio has 46 different panels made of 122 cards and 1,049 rows from this one builder.

### How a card is laid (the owner's last word, 23 and 24 December 2026)
- "Let's go with the header on the top and all options left to right on the bottom, so we can have bigger tiles with both icon and text, easy to read." This is the form for every panel of the app. In the old Studio only the table's and the data source's panels have it so far.
- A group is its heading on top and its options under it, left to right. Nothing stands at the left of its options. No icon stands without its word.
- All tiles of a panel are one size (64 high), four in a row at the usual width. The gap is 8 between tiles and 12 between groups. Every heading and first tile of a card starts at one left edge. Two short groups may stand side by side.
- Tiles in a row by the panel's inner width: under 304, three; under 520, four; under 760, six; wider, eight.
- One colour for every icon: the app's own accent. The owner tried a colour for each card and took it back: "Too many colors are becoming very flashy."
- A tile's word fits two short lines in every language. A longer word gets a short form; the whole word is said when pointed at. It is never cut.
- The older form, still used in windows: the name at the left, its control at the right, all names in one column as wide as the longest.

### Choices
- Two to six options are buttons, never a dropdown. A dropdown is only for a long list.
- An option that cannot be used now stays in its place, greyed. It says why when pointed at, and also when pressed. It changes nothing.
- A row that has no meaning for the thing chosen is not shown at all.
- Explanations are not printed on the panel; they are said when pointed at. A screen reader still reads them.

### Figures
- A comma typed as the decimal sign is read as a point. A figure is rounded to the row's number of decimals (two unless it says otherwise).
- A figure outside the row's limits, or words, is marked wrong while typed and not used. On leaving the field, a figure outside the limits becomes the nearest limit; words give the old figure back.
- Arrow up and down step by one step; with Shift, by ten steps. Holding a button starts repeating after 0.4 seconds.
- A row may show words where there is no figure ("Auto"). Emptying such a field sets "Auto" again. The first press on plus starts from the row's own starting figure.
- A field for a goal or target reads figures as people write them: 200m, 1.5k, 2 bn, 200,000, 90%. It then shows what it understood, with thousands apart. Words there give the message "This is not a figure:" with the words. Its plus and minus step by the figure's size: 830,000 goes by 10,000; 85 by 1; 0.75 by 0.1.
- A length may be shown in the person's own unit (centimetres) while another is kept. The figure last typed is shown again exactly, not a rounded copy.

### Texts
- A text holds at most 120 letters unless its row says another limit. When full it says "This field holds up to 120 letters."
- Several spaces and line breaks become one space in a one-line text; spaces at the ends are taken off.
- A person's own words are never translated and never spell-checked by the app.

### Acting and undoing
- A change acts at once on the page. While a slider or colour is being moved, the thing follows live; the whole move is one step of Undo.
- A colour window that is cancelled gives the old colour back.

### A colour blend
- At least two colours and at most eight. A new one takes the colour of its nearest neighbour. The arrows move a handle by 1, with Shift by 10.

### Remembered on this device only
- Which cards are open for each kind of panel; the panel's width; the last five choices of look. None of it is part of the document, and none is sent to others.
- A card opened by the app itself is not remembered; only the person's own press is.

### Widths and heights
- A control is 32 high with a mouse and 44 by touch.
- Cards stand 8 from both edges of the panel and 8 apart. No line and no grip shows at the panel's edge; only the pointer changes.

### On a phone (640 wide or less)
- The panel is a low sheet from the foot of the screen, 8 from the edges, rounded all round, with a grabber. Low, it takes about a third of the screen (never more than 46 in a hundred), so the thing being changed stays in view.
- Tap or pull the grabber: it stands tall over the page. Let it down: low again. From low, once more: shut.
- It has no edge to drag. The head hides the words that say where the thing stands.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| Nothing is chosen | The panel shows the options of the page itself (the slide, the dashboard). It is never empty. |
| Several things of one kind are chosen | The cards they share show, and a change goes to all of them. |
| Several things of different kinds | The old Studio shows only Arrange and Size. Wanted: every row they share, with "Mixed" where they differ. |
| The chosen thing is deleted | The panel shows the page's options, not those of a thing that is gone. |
| Words typed in a number field | The field is marked while typing. On leaving it the old figure returns. Nothing changes. |
| Escape in a number field marked wrong | The old figure comes back and is selected; the panel stays open. |
| 500 typed where the most is 100 | It is marked while typing and becomes 100 on leaving the field. |
| The number field is emptied | "Auto" where the row has one; else the old figure returns. |
| A figure held against another (a lowest against a highest) | It counts only once the field is left, never letter by letter. Refused, the old figure returns. |
| A very long text | The field grows with it. At the limit it says so; the rest of a paste is not taken. |
| A greyed choice is pressed | A message says why. Nothing changes. |
| A picture that cannot be read | A sentence under the field says so. The picture before stays. |
| A file that must stay (it belongs to the company) | "Remove it" is not shown. |
| A row starts to apply (a switch turned on) | It shows at once in its place; the other rows keep their places. |
| The app wants to fold a card you are typing in | It does not. A card that holds the keys is never shut by the app. |
| You opened or shut a card by hand | The app stops opening cards by itself until you choose another kind of thing with the mouse. |
| A range of cells is being dragged | The panel waits until the choice is finished. Nothing jumps. |
| The language is changed | All names change at once and the name column is measured again. Your own words stay. |
| A name too long for a narrow panel | The unit moves from the name to the figure. The name column is never more than about half the panel. |
| A very large panel (a table has 177 rows) | Only open cards are built; a folded one is built when opened. Its head still says its value. |
| By touch | Every control is 44 high; a tile grid has three in a row on a phone. A tap at the far left of a switch's row flips it once. |
| By the keys | Tab reaches each control. In a row of choices the left and right arrows choose. In a grid of tiles all four arrows, Home and End move. Space or Enter presses. |
| By a screen reader | A folded card's rows are skipped. Each control says its row's name; a switch and a choice say their state. |
| The device cannot keep small things | The panel works; the open cards and the width are not remembered next time. |
| A capability is switched off | Its card or row is not there at all. What was made with it stays. |
| You change to another tab of the page | The panel lets go of the thing on the old tab (the old Studio fails here, see below). |
| Reduced motion is asked for on the device | Cards open with no movement. |

## Known faults of the old Studio: do not copy
- **Two forms at once.** Most panels have names at the left, the table's has headings on top. Right: one form everywhere, headings on top.
- **Undo by the keys does nothing after a press in the panel** (D18), because the keys stay in the panel. Right: after an act in the panel the keys go back to the thing in hand, so Ctrl+Z works at once.
- **The panel still shows a chart of the tab left behind** (F413), and an option then changes a chart out of sight. Right: after a change of tab the panel shows nothing of the old tab.
- **Every press on a cell once opened a card that was mostly grey** (F9). Right: open the card that can act.
- **The panel says "6 cells" over "Count 5"** (F56). Right: one count.
- **One row filled paints the whole table** while the panel names only that row (F4). Right: the panel says exactly what a choice will change, and changes only that.
- **A long panel**: the text's panel, all open, was seven screens high. Right: few cards open at first; folded ones say their value.
- **No shared rows** for several texts, or a text with a shape, chosen together (P32). Right: show the shared rows.

## For each card

### Card 040. The right panel
Ifs and buts, proposed
- nothing is chosen: the panel shows the page's own options, never an empty panel (from the old Studio)
- a value is outside its limits: it is marked while typed and becomes the nearest limit on leaving (from the old Studio)
- a choice cannot be used now: it stays, greyed, and says why when pointed at or pressed (from the old Studio)
- a colour window is cancelled: the old colour is back, with no step of Undo (from the old Studio)
- a slider is dragged: the page follows live and the whole drag is one step of Undo (from the old Studio)
- several things are chosen and differ: the row says "Mixed", and a new value goes to all (not there: the owner decides)
- a value was changed by hand: a small arrow at its name gives back the value it follows (from the old Studio)
- a choice is pointed at: the page shows it before it is pressed (not there: the owner decides)

### Card 041. The right panel folds and fits a phone
Ifs and buts, proposed
- a card is folded: its head still says its value in a few words (from the old Studio)
- the page is opened again: cards stand as you left them, for each kind of thing, on this device (from the old Studio)
- the screen is 640 wide or less: the panel is a low sheet with a grabber, and the thing stays in view (from the old Studio)
- the keyboard of a phone is open: the field typed in stays in sight above it (not there: the owner decides)
- only the keys are used: every control is reached by Tab and worked by arrows, Space and Enter (from the old Studio)
- the panel is dragged wider: more tiles stand in a row, up to half the window (from the old Studio)
- the app would fold the card you type in: it does not (from the old Studio)

## Not found
- A rule for the first opening: which cards of each panel start open is set panel by panel, with no one rule written down.
- "Mixed" for a number or a text when several things differ. Only the table's cells have a mixed state.
- What the panel does when a phone's keyboard covers it. It was not found stated.
- Used lately, Find a setting and "opens what fits" exist for the table's panel only.
- Trying a choice by pointing at it, and opening a card large, are plans only (D114, D115).
- The items of lists opened by a place's own button (213 of the 1,049 rows) are not in the old list of rows.
- The panel's kinds of row were read in full. The 188 forms of cards were not read one by one here; each belongs to the page of its thing.
- The tool that lists the open points was not in this checkout; the points were read from the points data itself.
