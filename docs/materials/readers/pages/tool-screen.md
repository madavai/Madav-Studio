# tool-screen: what it must do

## Read from
- Day: 27 December 2026. Commit of the old Studio: 220bd77.
- templates/menu.js, ticks.js, chooser.js, away.js, inplace.js, win.js, said.js (heads and rules); tools/check-menu.mjs, check-ticks.mjs, check-away.mjs, check-win.mjs, check-inplace.mjs; docs/reference/ui.md, everywhere.md, house-principles.md; .claude/rules/ui.md, everywhere.md; templates/help/manual.json; tests/points.json.

## What a person can do

### Menus (card 038)
- Press a button that opens a menu. A box stands under the button, their left edges in line. Each line is an icon, a word, and at its right a note, a key, a tick, a switch or an arrow to more. A line that deletes is in the bad colour.
- Press a line: the menu shuts, then the act is done. A line to tick stays open.
- Press the same button again, press elsewhere, or press Escape: the menu shuts and nothing is done.
- Right-click where the app offers it: the same kind of menu stands at the pointer.

### Small cards (card 038)
- Press a button that needs a word or two from you (a note, a new tab's name). A small card stands by the button with its heading, a field and its buttons. A press elsewhere keeps what you typed. Escape or Cancel drops it.

### Windows (card 038)
- Open something that needs room. A window stands in the middle; the page behind is dimmed and does not move. At its top: a title, one line under it, a × at the corner, and full screen beside it on a large window. At its foot, at the right: its buttons, the main one last.
- Press full screen: the window fills the screen. Escape brings it back to its size; Escape again shuts it.
- Press outside the window: it shuts. If you changed a thing that is already there, the change is kept and a line says "Your change is kept" with Undo. If the window only offered to make something, nothing is made.

### A window of things to choose from (card 038)
- See a gallery of cards with a live small drawing and a name each, in groups. One press chooses; a double press or Enter chooses and makes. The arrows go from card to card. A line at the foot says what is chosen; the main button makes it.
- Type a word in its search: the cards that hold every word stay.

### A list to tick (card 038)
- Open a filter's list. Each line is a value with how many at its right. Press one: it is ticked and the page follows at once. Press again: it is not. "Clear" takes every tick off and the list stays. "Done" shuts it.
- With more than eight values a search stands on top. Dates stand by month, the days folded under each month.

### Messages (card 038)
- Do something: a short line says it at the foot of the screen, in the middle, for eight seconds, with Undo beside it where it can be undone.
- Press a button for something risky: its own words turn to "Click again" in red for four seconds. Press again in that time to do it.
- A notice that waits for you stands at the corner until you answer it.

### Typing a name where it stands (card 039)
- Double-press a name (a data source, a tab, a dashboard, a folder, a slide). It turns into a field in the same place with its words chosen. Type, press Enter: kept. Press elsewhere: also kept. Escape: the old name is back.
- On a touch screen, or for whoever does not know the double press, "Rename" stands in the thing's three dots and does the same.
- The name in the top line of an editing screen is always a field: press it and type.

### Moving things in a list
- Drag a thing: a line in the app's colour shows between which two it will land. A pale copy follows the pointer. Alt with an arrow does the same by the keys.

## The rules

### One of each
- There is one maker of menus, one of windows, one of small cards, one list to tick, one way to type a name, one message, one way to drag in a list. The owner: "I don't want separate engines... I want one engine for similar objects that is used across." No screen makes its own.

### Where a menu stands
- Under its button with a gap of 6. With no room under it, over it. Too tall for both sides: on the side with more room, as tall as that room, scrolling inside. It never covers its button and never comes closer than 8 to the window's edge.
- It stands over everything, moves with its button as the page scrolls, and goes when the button leaves the screen.

### What shuts what
- Anything a click opened shuts at a press elsewhere or on another button. Two things opened from the bar never stand on top of each other.
- What was opened from inside something stays with it: a list in Settings shuts alone; Settings stays.
- A press inside, or on the button that opened it, is not a press elsewhere.
- Of two windows, a press outside or Escape shuts the upper one alone.
- The press that shuts a window does nothing else: it never presses the page under it.
- A press is counted where it began. A finger dragged on the dimmed page shuts nothing.
- Going to another page shuts every menu and card, but not a window: a window is left by its own act.
- The two work panels, the right panel and the assistant's panel, stay open while the page is pressed. They shut by their own ×.
- The message at the foot is never "outside": its Undo may be pressed while a window stands.

### Keep and close (the owner's choice)
- A press outside a window or card keeps what was changed and shuts it, and offers Undo. There is no question "Do you want to keep your changes?".
- × and Escape are the window's Cancel: what was not confirmed is dropped.
- A window whose choices act at once (switches, order) has no foot and no Cancel.
- A field being typed in gives its words before the window shuts. A value the app refuses goes back to the one before.

### The page behind
- While a window stands the page behind does not scroll, bounce or shift sideways. Only the window's own content scrolls. In the dark look the window is lighter than the page, with a firmer edge, so it stands out.

### Words and looks
- Sentence case. The title is medium; the line under it is one sentence. Buttons say what they do ("Save", "Make the dashboard"), not "OK".
- Buttons and fields are 32 high, lines of a menu 28, and both 44 by touch. Two corners only: 9 for boxes and buttons, 6 inside them.
- The gaps are 4, 8, 12, 16, 24 or 32. Movement takes 0.12 or 0.2 seconds; none when the device asks for less motion.
- Under the pointer a line or button takes a light tint. Nothing lifts or grows. A tile lights its edge, not its ground.

### On a phone and a tablet
- On a phone (640 wide or less) a window rises from the foot of the screen with a grabber. Swipe it down past a third, or flick it: it shuts, as its Close would. The × stays.
- On a tablet a window stands in the middle, above the keyboard.
- The page behind stands still. The keyboard does not open by itself when a list with a search opens.
- A greyed button in the phone's sheet says why when pressed, as on a computer.

### Names
- Spaces at both ends are taken off; several spaces become one. A name holds at most 80 letters unless its place says less: 60 for a data source and a design theme.
- An empty name is refused, in the same words everywhere: "A name cannot be empty: “Sales” stays." If the thing has a name of its own under the given one: "A name cannot be empty. Type “Sheet 1” to give its own name back."
- The same name again changes nothing and is no step of Undo.
- A person's own names are never translated.
- After a rename on the home a line says it, with Undo.

### Messages
- One message at a time, eight seconds. Two said in the same moment stand in one message.
- Its Undo takes back exactly what it names. As soon as something else is done, the Undo leaves the message.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| The button is at the very foot of the screen | The menu stands over it. |
| The menu is taller than the screen | It is as tall as the larger side and scrolls inside. |
| The button is at the right edge | The menu moves left until it is whole, 8 from the edge. |
| A thing as large as the screen opens a menu | The menu stands on it, inside the screen. |
| A line that cannot be used | It stands greyed; the arrow keys pass over it. |
| By the keys in a menu | The first line is in hand. Up and down walk the lines and go round. Home and End go to the ends. Enter presses. Escape shuts and the button has the keys again. |
| By the keys in a grid of tiles | Left and right go one on; up and down go a row. |
| By the keys in a list with a search | The search has the keys. Down goes to the first value, Enter ticks the first value left. |
| By the keys in a window | Tab stays inside the window and goes round. |
| Escape with words in a window's search | The search is emptied first. The next Escape shuts the window. |
| A list to tick: nothing is ticked | Everything is shown. Nothing ticked never means nothing shown. |
| A list to tick: no value holds what was typed | "No match." |
| A list to tick: no values at all | It says so in the place's own words ("Nothing to choose from."). Clear and Done stay. |
| A list to tick: very many values | The first ones are drawn, and "Showing the first 200. Type to narrow." says so, with the number of that list. |
| A list to tick: the page refuses a tick | It is not shown as ticked. |
| A list to tick: a ticked value is gone from the data | It stays in the list so that it can be unticked. |
| A list to tick redraws the page | Your scroll, your typed word and your place in the list stay. |
| Many days in a list (more than 31) | The months are folded; an arrow, or Right and Left on the line, opens and shuts one. A search opens the months it finds something in. |
| Two menus' buttons pressed one after the other | The first shuts as the second opens, with one press. |
| A window is opened over a window | The upper one alone answers. Shutting it leaves the lower as it was. |
| A window while a file is being read | × puts the window away and the reading goes on. Only "Cancel" stops it. |
| A name left empty | Refused and said; the old name stays. |
| Only spaces typed as a name | The same as empty. |
| A thing that had no name and still has none | Nothing is said. |
| A name longer than the limit | No more letters are taken; a pasted one is cut. |
| A name another thing has already | The place decides. Where two may not be the same it is refused and the old one stands (a tab, a column). |
| A name inside a tile that is a link | A press in the field opens nothing; the tile is not dragged meanwhile. |
| The page is drawn again while a name is typed | What was typed is kept. |
| Enter, then the field loses the keys | It is kept once, not twice. |
| Escape while typing a name inside a window | Only the naming ends. The window stays. |
| The language is changed while a menu is open | Its words change and it is placed again so that it stays inside the screen. |
| Switched off capability | Its line is not in any menu. |
| Less motion asked for | Menus and windows show and go at once. |

## Known faults of the old Studio: do not copy
- **A right click on a tile, a bar or a chart's Total row opens nothing** (B16, F453). Right: the thing's own menu, at the pointer.
- **A window waits for its × or for Cancel.** The owner reported this three times. Right: a press anywhere outside is enough.
- **A double press on the first tab's name opens nothing**, and with unsaved cells it is refused although the menu allows it (F129). Right: a double press always opens the name where Rename is allowed.
- **One message takes the place of another before it is read** (F46). Right: both can be read, one after the other.
- **A message's Undo takes back another act than it names** (F126). Right: it undoes what it says.
- **The window Earlier versions stays when the browser's Back is pressed** (F152). Right: Back shuts the window first.
- **"Edit the figures" has no Undo** (F440). Right: one step.
- **Words left in English** in French and Spanish menus and windows (F148, F422, F429, F470). Right: every word comes from the table of words.
- **Six rows show in a tall window with its lower half empty** (F289). Right: the content fills the window.
- **A window's words do not follow what is chosen in it** (F262). Right: they do.
- **Enter in a window's field does nothing** (F250). Right: Enter is the main button.

## For each card

### Card 038. Menus, windows and small cards
Ifs and buts, proposed
- there is no room under the button: the menu stands over it, never on it (from the old Studio)
- a press outside a window with something changed: the change is kept, and Undo is offered (from the old Studio)
- a press outside a window that would make something new: nothing is made (from the old Studio)
- Escape: the upper thing alone shuts, and the button that opened it has the keys again (from the old Studio)
- a list to tick has nothing ticked: everything is shown (from the old Studio)
- on a phone: a window rises from the foot and is swiped down to shut (from the old Studio)
- something half typed would be lost by Escape: it is dropped without a question (from the old Studio)
- a long list has a "Select all": the old Studio has only Clear (not there: the owner decides)

### Card 039. A name is typed where it stands
Ifs and buts, proposed
- the name is left empty: it is refused in plain words and the old one stays (from the old Studio)
- a press elsewhere: the new name is kept, as with Enter (from the old Studio)
- Escape: the old name is back and nothing else shuts (from the old Studio)
- the same name is typed: nothing is changed and there is no step of Undo (from the old Studio)
- a touch screen: Rename in the three dots opens the same field in the same place (from the old Studio)
- two things would have one name on the home: both are allowed (not there: the owner decides)
- you may not change the thing: the name does not turn into a field (from the old Studio)

## Not found
- A written rule on whether two documents may have the same name. Tabs and columns refuse it; for documents on the home nothing is stated.
- "Select all" and "invert" in the list to tick.
- How a name is started by the keys alone everywhere (a key such as F2). Only Rename in the menu is sure.
- The number at which a long list is cut is set by each place; no one number is written.
- Not read: the drawing of each gallery window (shapes, icons, steps); they belong to other parts.
