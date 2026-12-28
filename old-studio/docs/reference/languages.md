# Languages: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/languages.md`.

## Writing a slide, and decks in (continued)

- **The user's own words in a window or a strip carry `translate="no"`** (a slide's title read from a file, a file's name): the
  language watcher leaves them, so "Open points" never turns French. A long text of the interface (over 170 characters) is
  translated only when the word list holds it word for word.

## Rules (continued)

- **Languages: English, French and Spanish** (the owner ticked "languages", then removed Portuguese: "Just keep English, Spanish, and French"; the block "languages" in `shell/`: `WORDS`,
  `PATS`, `MONS`, `langSet`, `PORTAL.shell.lang`; chosen in Settings, kept as `portal.lang`). **The pages keep drawing in English**; a
  watcher on the document and on every view's root puts a text into the language **only when it stands in the word list word for
  word or fits one of its fixed patterns** ("Download <name>", a month), and remembers the English (`I18N_SRC`), so English brings
  every word back. No model. A name from the data, a figure and a text the owner wrote on a page are never touched; figures keep
  their English form. **Words inside `translate="no"` or a field being written (contenteditable) are left alone, also when they change
  or are added** (`held` in the watcher: words typed on a canvas in French once became French under the caret). **A view needs nothing and must not translate anything itself**; a new text of the interface is added to
  `WORDS` with its two translations (French, Spanish) (one that is missing stays English). The shell reads an option's English when it chooses a
  button's icon (`enOf`). **Be honest about it: the list covers the bar, the windows, filters, measures, chart names and months,
  not every sentence of every page**, and a downloaded file is in English. The hover names of the engine's icons (the tools over the
  KPIs, the chart icon and its forms) are in the list too (the owner chose "icon names in four languages", now three); a new icon's name is
  added there with its two translations.
  **A page's own sentences are put together from fixed frames** (the owner chose "wider language coverage"; `tOne`, `R` in `shell/`):
  a text is looked up whole, then as parts joined by " · ", then against `PATS`, and a pattern puts the parts it holds through the list
  again (up to four levels), so "CHRs deployed, Jan to Nov 2026" is the frame "<caption>, <period>" round two entries. A pattern's third
  element says when it may stand: `true`, at least one part translated; `"all"`, every part with words in it translated (so a name from
  the data never stands in English inside a French frame; the frame is skipped and the text stays English); `"m"`, one form per
  language with the months put in (`MONS` holds Jan and January). A sentence starts with a capital, and "nov.." loses its second stop.
  The lower-case entries of `WORDS` ("charged back", "people charged time", "hours") are the pieces those frames are made of. Covered:
  the front page's questions and captions, the KPI pages' and blocks' headings, captions, pagers and summaries,
  Help, the tour, the commands, Present, Download, About this data, the Add window. **Still English**:
  names from the data, and screen-reader labels of chart marks. A new
  sentence of a page with figures in it gets a frame in `PATS` (specific frames before the general ones at the end); the walkthrough
  block "more languages" checks a pager, a caption and a heading with its count in French and Spanish.
- **Send to and a dashboard of sent tiles in three languages (plan step U18)**: "Send to…" (Envoyer vers…, Enviar a…), "Show on <name>"
  and "Copy to <name>" (patterns), "A dashboard" (for "<A dashboard> holds up to n tiles"), the empty dashboard's and New dashboard's
  words; My dashboard's and Compare's words are deleted from `WORDS` and `PATS`.

- **The motion engine's words (plan step L1)**. The Controller chip and its four kinds (Slider, Dial, Play bar, Chips), a controller's card, a thing's Motion card (Driven by, Follows, the properties, Lasts, Moves, Soft, Spring, Steady, Preview, Add what follows) and what the screen says speak French and Spanish (`WORDS` in `templates/shell/languages.js`); the presentation file's sentence "On <slide>, what moves stands in its finished state." is one of `PATS`. A controller's own name and its values are the user's words: drawn with `translate="no"`, never translated.
- **Recipes' words (plan step L2)**. The When … then card, its seven Whens and eleven Thens (and their short forms on a recipe's
  line), its rows and what the screen says, and the file's sentence speak French and Spanish (`WORDS`, two `PATS`); a thing's own name
  in a menu is the user's (`translate="no"`). Ask Madav's chip is its own key ("Ask\u00a0Madav": "Madav" in French and Spanish).
- **The Help's words (plan step H1)**. The manual's own controls and headings (Help, Search the manual, Try it, Play, Pause, Replay,
  Steps, Example, What plays where, Keyboard shortcuts, Click here next, a count of steps) speak French and Spanish through `WORDS`
  and one `PATS`, as every screen. An entry's sentences (title, line, where it is found, steps, example, keywords) are the manual's
  values in the three languages and are drawn as they are (`translate="no"`), so search works in the language shown. A step says what
  to click with "{1}", "{2}" for its `things`, each named in English as the app names it; the screen writes the app's own word for it
  in the language shown (`PORTAL.shell.lang.t`), so a step never names a thing otherwise than the app does, and
  `tools/check-help.mjs` holds that every such thing stands in the word list in French and Spanish. The stage's words are the app's
  own English words, put into the language by the one word list like the screen they draw.

## A presentation's own sections' words (plan step NF4)
- The strip's and the slide panel's words for sections (Add section, Remove section, Remove section and slides, Untitled section, the
  fold arrow's, the sayings) in French and Spanish (`WORDS`, three `PATS`: "Remove the section and its N slides", "Section and its N
  slides removed", "Slide moved to <section>"); a section's own name is the user's (`translate="no"`).
- **Keep my work in my drive's words (step DS1)**: the switch, the status line, the note, the newer copy's question and Continue from my
  drive in French and Spanish (`WORDS`; the drive's own name and a device's kind inside fixed frames, `PATS`).

## The register's words (plan step RG1)
- **Three languages in the register**: each description's `words` holds `en`, `fr` and `es` (a name, synonyms, the words the sentence
  uses); a capability's French and Spanish name is the app's own word in `WORDS` (`shell/languages.js`) where the app has one, held by
  `tools/check-register.mjs`; the object sentence, a combination's name and a suggestion's reason are put together from fixed frames per
  language (`frames`: `mo`, `rc`, `ctl`, `libMo`, `libRc`, `libData`, `why`); a controller's own name is the user's and goes in as it is.
- **Looks' words (plan step L3; decision 1643)**. Looks is "Aspects" in French and "Aspectos" in Spanish (a look: "Aspect", "Aspecto").
  The card, its rows and its sayings, "This step shows", "Goes to look", "The looks" and the download's sentence are in `WORDS` and two
  `PATS` ("Step N shows"; "On <slide>, each look is a slide of its own…"). A look's name is the user's own words (`translate="no"`).
- **Living blocks' words (plan step L4; decision 1658)**. Blocks is "Blocs" in French and "Bloques" in Spanish (a living block: "Bloc
  vivant", "Bloque vivo"). The six names (Barres en course, Flux, Chiffre qui compte et jauge, Avant et après, Une chronologie qui se
  joue, Une carte qui respire; Barras en carrera, Flujo, Cifra que cuenta e indicador, Antes y después, Una línea de tiempo que se
  reproduce, Un mapa que respira), their lines in the gallery, the card's rows and its sayings stand in `WORDS`; a block's own
  drawing (its members, months and figures) is data and carries `translate="no"`. "Time, as the slide comes in" is "Le temps, à
  l’arrivée" and "El tiempo, al entrar": the longer words were cut in the Motion card.
- **More living blocks' words (plan step L5; decision 1660)**. "A wheel of stages" is "Une roue d’étapes" and "Una rueda de etapas"; "A funnel that fills" "Un entonnoir qui se remplit", "Un embudo que se llena"; "A tree that unfolds" "Un arbre qui se déploie", "Un árbol que se despliega"; "Icons that fill" "Des icônes qui se remplissent", "Iconos que se llenan"; "Progress rings" "Anneaux de progression", "Anillos de progreso"; "A thermometer" "Un thermomètre", "Un termómetro"; their gallery lines, the rows Stages, Tree, Org chart, Each icon and their sayings in `WORDS`; Drawn as keeps the app's existing words ("Dessinée en", "Dibujada como"). A block's drawing is data (`translate="no"`).
- **Living blocks on dashboards and a block's speed, their words (plan step LD1; decision 1796)**. "Speed" is "Vitesse" and "Velocidad"; "Slow", "Normal", "Fast" are "Lent", "Normal", "Rapide" and "Lento", "Normal", "Rápido"; "Its own time" "Sa propre durée", "Su propio tiempo"; the time a month or a stage takes is written "0.8 s par mois", "1.2 s par étape" and "0.8 s por mes", "1.2 s por etapa"; "Plays" keeps the app's own words ("Lecture", "Se reproduce"); "On opening", "On a click", "Again and again" are "À l’ouverture", "Au clic", "En boucle" and "Al abrir", "Con un clic", "Una y otra vez"; "Follows its controller", "Stands still", the sayings of a block placed on a dashboard and the Help's two entries are in the three languages (`WORDS` of `templates/shell/languages.js`, `templates/help/manual.json`, `templates/register.json`). A block's own drawing stays data (`translate="no"`).
- **The design options of a living block, their words (plan step LO1; decision 1872)**. Every card, row, choice and saying of LO1 stands in `WORDS` (`templates/shell/languages.js`) in French and Spanish: the cards Style, Couleurs, Libellés et chiffres, Membres, Forme, Style d’animation, Notes et tampon (Estilo, Colores, Rótulos y cifras, Miembros, Forma, Estilo de animación, Notas y sello); the styles Net, Gras, Contour, Doux, Dessiné à la main (Limpio, Negrita, Contorno, Suave, Dibujado a mano); Drawn as and each kind's looks; the rows of every card. A word the app already had keeps its translation (Bold is Gras, Wide is Large). The member that adds the rest up is named when The rest as one is switched on, in the language in use (Other, Autre, Otro), and kept with the block (`otn`), so a block made in French says Autre wherever it is read. A note, a stamp, a member's name and a figure stay data and are never translated. The register's twenty-eight options and the Help's five entries are written in the three languages.
- **The phrase box's words (plan step L6; decision 1672)**. "Say it in a few words" is "Dites-le en quelques mots" and "Dígalo en pocas palabras"; "Place it" is "Placer" and "Colocar"; the chips Block, Measure, By, Over, When, Only, Target, Bars, their lists ("As the block wishes", "The months", "All months at once", "All months", "The last n months" by one `PATS`, "All of them", "No target") and the sayings ("Not understood", "No block was named, so nothing would be placed.") in French and Spanish (`WORDS`). The small words a phrase is read by are the register's `phrase` values in English, French and Spanish, never the screen's; a data name, a member and the words typed are the user's (`translate="no"`).
- **The ideas' words (plan step RG2; decisions 1686, 1688 and 1698)**. The marker reads "✦ 3 ideas", "✦ 3 idées", "✦ 3 ideas" ("1 idea", and "n ideas" by one `PATS`); the list: "Ideas", "More ideas" ("Plus d’idées", "Más ideas"), "Fewer ideas", "Not now" ("Pas maintenant", "Ahora no"), "Apply", "Search the ideas", "No idea uses those words.", "No more ideas for this one.", "Nothing else fits here.", "Ideas put away for this one. They stay in its own menu."; the card "In words" ("En mots", "En palabras"), "Show ideas", "1 sentence", "sentences", "Nothing yet"; "Applied" and "Undo takes it back"; and what a dashboard says after an idea is applied or a word of its sentence changed, by two `PATS` ("<idea>: applied to “<tile>”. Undo takes it back."). An idea's name and its reason are made by the register in the language in use (its `words` and its frames `why`, `whyData`, `whyHas`, `whyOn`, `tile`, `tile0` in English, French and Spanish), never by the screen, and stand `translate="no"`; so do a tile's name and the data's names. The lines the Help's scenes show for the ideas are the scenes' own, in `WORDS`.
- **Finding a shape and growing a diagram, their words (plan steps SH2 and SH5)**. "Recent and pinned" ("Récentes et épinglées", "Recientes y fijadas"), "This design theme's shapes", "Pin", "Pin this shape", "Pinned: press to let go", "Read as" ("Lu comme", "Leído como"), the field's example, the sayings; "Grow the diagram this way" ("Faire pousser le diagramme de ce côté", "Hacer crecer el diagrama por este lado"), "Several forms", "Shapes and lines" and the sayings of a growth (`WORDS`). The words a shape is described by are the register's `phrase` values `num`, `shape` and `alias` per language; a shape's names in French and Spanish are the word list's own, handed to the reader by `PORTAL.shell.lang.word(s, lang)`, a word of the list in any language whatever the language in use.

## The Steps and Controllers windows, before and after the step, a step's pace and note (plan steps SG1 and ST4)
- **Words**: the windows' groups (A strip of steps, How a thing comes in, Inside a step, Before and after the step, Pace and notes, Controllers), their lede, state lines and buttons (Place it, Comes in like this, Goes out like this, Use it), the panel's rows (It, From, Towards, Step, Seconds, Note, Drives, The thing chosen, Nothing yet), their sayings; Trail is Traînée and Rastro, Build up Accumulation and Acumulación (the register's names, checked against `WORDS`); "Step n's pace and note" is one `PATS` (Rythme et note de l’étape n, Ritmo y nota del paso n); Play by itself, As the strip, By itself, once the dashboard is read. A card's name and line come from the register in the language in use (`PORTAL.register.gallery(reg, which, lang)`); a step's note is the user's words (`translate="no"`).

## The timeline, a step's part and the spotlight (plan steps ST3, ST2, ST7)
- Timeline (Chronologie, Cronología), In reading order, Points at (Montre, Señala), Point at the largest, Spotlight (Projecteur, Foco), "Step n's spotlight" (one `PATS`), the band's, the card's and the sayings' words in French and Spanish (`WORDS`, two `PATS` of the download); a part's name, a step's name and a tile's name are the user's (`translate="no"`).
## Shapes with dials and looks, their words (plan step SH6)
- The family "Shapes with dials" (Formes à réglages, Formas con ajustes), Polygon or star, Soft blob, Wave band; the dials Sides, Depth of points, Roundness, Twist, Bumps, Wobble, Waves, Depth; Another one (Une autre, Otra) and its button Deal (Tirer, Repartir); Breathes (Respire, Respira) and "Softly, there and back"; the cards Dials (Réglages, Ajustes) and Look; Stripes, Cross-hatch, Roughness, Hand, Another hand, Frost (Givre, Escarcha), See-through; the export's sentence about frost (one `PATS`); the small words a phrase says a dial by (sides, points, corners, star, pointed, polygon, rounded, soft, twisted, bumps, wobbly, waves, deep) in `WORDS`, handed to the shape reader in the three languages. The register's lines `follower:breathe`, `deck:shapedials` and `deck:shapelooks` and the Help's two entries are in three languages. A dial named "Points" would have been the app's word for a score: it is "Depth of points".

## Madav's own shapes, their words (plan step SH3)
The four families (Douces et organiques, Géométrie moderne, Étiquettes et badges, Flèches et flux; Suaves y orgánicas, Geometría moderna, Etiquetas e insignias, Flechas y flujos), the thirty-nine names and the dials (Squareness, Taper, Bend, Fullness, Petals, Leaves, Bulge, Cut depth, Head, Notch, Tab width, Shaft, Point, Coils) in `WORDS`; Slant and Width are the app's own words; the register's `deck:shapesown` and the Help's entry in three languages.

## The Help's left side, its words (plan steps HW1 to HW3)
For you, On this screen, Opened lately, The home, A slide, This page, 1 entry, Works on, also on slides, also on dashboards and their sayings in French and Spanish (`WORDS`; three `PATS`: "n entries", "n found for", "All n for <chapter>"); a chapter's short name on the rail is the manual's value in three languages; what is typed in the search stands in its own `translate="no"` span.
## L9's, LO2's and CT2's words (plan steps L9, LO2, CT2)
The nine names and lines of Parts of a whole (Les parties d’un tout, Partes de un todo), Sankey, Glass (Verre, Vaso), Squares, Coins, Each coin and what a block says it cannot draw; Bring it to life (Lui donner vie, Darle vida), Living block, Back to a chart, the gallery's reasons ("Needs two months or more." and the like), Compare, No switch, Two periods, Stands on, Says itself in a sentence; Compare switch (Bascule Comparer, Conmutador Comparar), Stepper (Compteur pas à pas, Contador paso a paso), Side shown, How many, in `WORDS`. What a block says of itself is made from the register's four `blk…` frames in the language in use; a switch's words, a period's name and a member's name stay data.

## Shapes with depth and symbols for work, their words (plan step SH10)
The two families (Formes en relief, Formas con relieve; Symboles de travail, Símbolos de trabajo), the nineteen names and the dials
(Discs, Base, Shine, Lift, Racks, Items, Floors) have their French and Spanish in `templates/shell/languages.js`; a name the app already
uses for something else is said apart (Person shape, Screen shape, Lock shape, Globe shape: the icon picker has a globe), decision 2203's rule.

## Shapes that know a figure or their words, their words (plan step SH7)
Fills to a figure, Choose the figures, the card's hint and the three sentences said (its figure chosen, the tail joined, the tail free) in
French and Spanish in `templates/shell/languages.js`.

## Live figures' words (plan step Y1)
- "Insert a figure" (Insérer un chiffre, Insertar una cifra), its hover line, "Search the figures", "This dashboard", "A figure", "Live
  figures" (Chiffres vivants, Cifras vivas), "No figure has those words", "No dashboard has figures yet" and the two sayings (the figure
  stays live; a KPI with no single figure) in French and Spanish (`WORDS`); a KPI's name and a page's name in the menu are the user's
  (`translate="no"`), and so is a figure drawn in the words.

## Callouts' words (plan step Y2)
- "Callouts" (Annotations, Anotaciones), "Add a callout" (Ajouter une annotation, Añadir una anotación), "A note", "1 note hidden" and
  "n notes hidden" (one `PATS`), the hint and the sayings in French and Spanish (`WORDS`); a note's words and its point's name stay the
  user's (`translate="no"`).

- **TD1's, Y5's and Y8's words (plan steps TD1, Y5, Y8)**: the card Living sentence and its rows (Stands, Can be moved, Worked out, Formula, A word to press), Then and now with Then and Now, Steps through's A page filter, and every saying of the three in French and Spanish (`WORDS`); the words of a sentence, its choices and a grouping's members are the user's (`translate="no"` on a period's name and a member).

## TD2's, TD5's and TD7's words (plan steps TD2, TD5, TD7)
- **The strip's rows and sayings**: Steps from (Étapes depuis, Pasos desde), By hand (À la main, A mano), From the script (Depuis le texte, Desde el guion), From the arrows (Depuis les flèches, Desde las flechas), Script (Texte, Guion), Found (Trouvé, Encontrado), Make them again (Les refaire, Rehacerlos), what Found says (one `PATS` for "n sentences name nothing yet") and the sayings in `WORDS`; the working's sentences are the register's frames `work…` in the language in use; a script's sentences, a measure's and a file's names stay the user's and the data's (`translate="no"` on the cards).

## ST5's, ST9's and ST8's words (decisions 3760 to 3779)
- From a chart's months (Depuis les mois d’un graphique, Desde los meses de un gráfico), Waits for (Attend, Espera), The answer (La réponse, La respuesta), Record my pace (Enregistrer mon rythme, Grabar mi ritmo), Next step, End the recording, Clear the pace, Your guess, Exactly right, Off by and their sayings in `WORDS`; a controller's and a chart's name stay the user's.

## FX3's, FX4's and FX6's words (decisions 3870 to 3882)
- Choices (Choix, Opciones), Then goes to (Puis va à, Luego va a), The story's map (La carte de l’histoire, El mapa de la historia), In the story (Dans l’histoire, En la historia), While a figure holds, the seven rules, In the story now, Skipped now, Worked out from (Calculé à partir de, Calculado a partir de), Gives way (Cède, Cede), "Step n's path" and "n choices" (`PATS`), the file's sentence on choices (`PATS`) and the sayings in `WORDS`; a choice's words, a figure's and a controller's name stay the user's.

## "Background", never "ground", and the cards' one name each (step TH-D, 22 December 2026; observations 469, 470; decisions 5500, 5501, 5503)
- The owner: "Why are you calling it "ground" here? It should be "background."" and "Change it everywhere". On the editing screen the word a person reads is Background (Fond, Fondo, as French and Spanish already said): the card, the colour "Dark background" (Fond sombre, Fondo oscuro), a living block's row Background and "No background of its own", the fill "The slide's background" and "The slide's own background, as if the shape let it through", "The house's background", the Shapes window's family "Backgrounds, patterns and dividers", the weather card's three lines, "A picture for the background is a PNG, JPEG, WebP or SVG file.", "The picture is on this slide's background." (and the band's and a page's). The rows `Ground` and "The cover, main and closing pages share it" are deleted from the list.
- New in `WORDS`: Fonts (Polices, Fuentes), Areas and shapes (Zones et formes, Áreas y formas), Page file (Fichier de la page, Archivo de la página), "A gradient along a line", "A gradient from the middle", "The background of the theme this slide wears", "Covers the page; what is beyond it is cut", "Whole, inside the page", "To the page's shape" (a band is no slide). "Typefaces", "Areas of the main page", "The slides' tiles" and "Words on the cover" are no longer said.
- "Delete the page" is "Eliminarla" in Spanish (beside "Sin portada"): with the shared cards on a cover's panel the column of names is wider and the longer words stood on two lines.
- Outside the editing screen the word stands as it was: the show's "Ground of the slide" and the Templates screen's sentences; the owner decides whether they follow.
- **A tile's notes, a sentence each (step FX15, decision 5779)**: a text of several sentences that no frame of the list knows whole is taken apart (`tSaid`, `templates/shell/languages.js`) and each looked up by itself; only where every one is known is it written in the reader's language, else it stays English whole. The notes of `said` (`lib/widgets/kpi.js`) are in `WORDS` and `PATS`: a new note adds its line there. A notice says its month through the list (`t`, handed to `PORTAL.notice.lay`), and its tile's title only where the app named the tile (step FX20).
- **A name is never put through the app's words (step FX20, decision 5800)**: a chart's own name (typed; not the one the app composes, `auto`) stands as it was written in its
  head (`ownName` in `widgets/kpi.js` marks it `translate="no"`), in its notice (`own` of an item handed to `PORTAL.notice.lay`; the line itself is marked, as it is said in the
  reader's language already) and in every sentence that names it. In a sentence of `PATS` a part between quotation marks, and the part of a frame flagged `"name"`, is a name: it is
  given the list's own word where the list has it word for word ("Main"), else left as written, never read by another frame. Before, French said "Discount as a share of revenue,
  month par mois en 2026". A new frame whose part is a name stands in quotation marks or carries `"name"`. The walk's block "FX20".
- **What stayed English (step FX22, decision 5812)**: "Type a title" and "Type a title first." (A new chart); every sentence a tile says In words (`insights` and `byMonth` in `widgets/model.js`) and under What
  changed (`bridge` in `widgets/kpi.js`); the quality lines of About this data (`PORTAL.profile.say`), which had frames that gave way whenever the column's own name was not a word of the app's list. A name in such a sentence
  stays as it is written: its frame carries `"name"`, or `"m"` where it holds months (its parts are never looked up). A frame of `"m"` that ends a sentence gets its capital and its one full stop as every other (`tEnd`). The legend of What
  changed read "Up" as the word of a height ("Hauteur", "Alto"): in every language it says "The two periods", "A rise", "A fall", in a downloaded file too. A new sentence of the engine adds its frame here. The walk's block "FX22".
- **A person's own words stay as they are written (step FX26, decisions 5870 and 5872)**: a place that draws data says whose words stand in it, `PORTAL.shell.lang.own(node, words)` (`words()` gives anything with `has(word)`), and
  under that node such a word is never put through the list, whole or as a part of a frame; in a frame it counts as known, so "Goal by month" is "Goal par mois". The nearest place counts, and an element with `translate="yes"` holds
  the app's own words again. The engine says it once (`PORTAL.kpiHost.own` on every tile it makes and on the page; `mineOf`: members, columns' names, the units made of them, the title), so a chart brings its words to another dashboard,
  a slide and the show. `named(node, name)`: where a thing's name stands (the trail, the home's tile, a card of the chooser; since step FX27 a slide in both strips and the show's count, whose name on hover was still translated). `t(word, at)`: `at` the place it will stand in, or `true` for a word that may be a column's or a member's,
  wherever it is listed (a menu asks where it opens; `app: true` on a menu whose lines are the app's alone). In `PATS`, a part in quotation marks or of a frame flagged `"own"` is a name a person gave: the list's word only for the names
  the app gives by itself (`GIVEN`). Never a word taken out of the list because a column is called so. Limit: where a chart draws the app's own word beside the data (Total, Other, Share) and a column or a member has that very name, both
  read as written. The walk's block "FX26".

## A chart's title on a slide (step FX30, 24 December 2026; decision 5961)
- It is the slide's own words in every language, also where it reads as the title the app would give ("Hours by country"): `PORTAL.kpiHost.ownTitle`, asked by `PORTAL.farNode` on a slide. On a dashboard a title the app gave is said in the reader's language, as step FX26 has it.

## A word stands in the dictionary once (step WK-A, 24 December 2026; the full walk's fault A6, point F356; decision 10044)
- The dictionary is asked by the English words alone: `WORDS` of `templates/shell/languages.js`, and what a part read after the first screen hands in (`PORTAL.shell.lang.more`). The same English words written a second time with other French or Spanish words take the first one's place wherever the first was right, without a word. So the Colours window said "Utilisés récemment" for its colours once the table's panel had handed in its own "Used lately".
- **"Used lately" stands once, "Utilisées récemment"**, in the shell's list: it is right over the colours of the Colours window and reads over the panel's chips as the options used lately; `templates/tguide.js` hands in none of its own, and the Help's French sentence that names the heading says the same.
- **The guard, `tests/test_wordsonce.py`**: every list as it is written; a word written twice with other words fails with both places. The 28 other words that stood so on main as the guard came in ("Shown again" and "Stands apart" came with steps merged while it was built) are `tests/words_twice.json`, each waiting for a step of its own (which of the two is right where, and the one way to say both); that list may only become shorter, and a word is never added to it.

## Small words on dashboards and tables (step WO1, 25 December 2026; F557, F534, F542, F529; decisions 10105 to 10107)
- **What is said is not said again (decision 10105)**: a phrase that stands in the list as the reader's language has it is never put through a frame. The panel says a tile's name itself (`tr`) and the watcher then
  met "Part du total", which the frame of "... total" made into "Total Part du"; eight phrases of the French list and seventeen of the Spanish could go so. `SPOKEN` in `templates/shell/speak.js` holds what `DICT` says; `tOne` leaves such a text alone, whole texts only.
- **A word that stands for two things has an entry for each**, told apart by the mark nobody sees (`\u2060`, as "Look up" has it): "Left out" is a column's kind (Écartée, Omitida), "Left out\u2060" the members and things left out of a chart, a
  pivot and an answer of the assistant (Laissés de côté, Fuera). The mark is for words of the screen alone: nothing a chart draws carries it, for its figures leave the app as a workbook, copied cells and a presentation file (`tests/test_placed.py`).
- **The view a dashboard keeps by itself is named in the reader's language (decision 10106)**: Ma vue, Mi vista, with its number, in the panel Saved views, in the field to rename it, in the field Name this view and in what is said of it. It is kept as
  "My view"; `PORTAL.sviews.given(name)` and no `st` say that nobody typed it. A name a person typed is never translated, "My view" itself too: `PORTAL.sviews.quoted(v)` is the one way a view's name stands in a sentence. Limit: such a view
  renamed by its pencil to the very words "My view" reads as the given one. Saved from the panel it takes the name the reader saw.
- **A chart's scale speaks the reader's language, each sentence in its own place (decision 10107)**: "Weight across" is "Weight, à l’horizontale" and "Weight, en horizontal", "Sales, up to 70", "More (up to 360)", the sentence under a box and whisker with figures below zero, "of the
  limit", "up 12% on 2025" under a forecast, "goal 60", "no goal set", "On track" and "Close" (a goal that is near: Presque, Casi) on a scorecard. They are `PLACED` of `templates/shell/languages.js`, not `PATS`: [pattern, [French, Spanish], place], the place a selector of the element whose words they are.
  `tPlaced` (`templates/shell/speak.js`) reads one there alone, never on hover, never on a part of a sentence; so a member called "Walk across", a shop called "goal 60" or a presentation called "What we do across" stays as it is written wherever it is shown. A frame of `PATS` is
  tried on every text that shows: a sentence that a name could read like belongs in `PLACED`. In its place a pattern may take any figure, money written by its letters too ("up to CHF 936"), and a line of several parts is read part by part however long it is (a forecast's passes 170 letters). A new word on a scale adds its line there and its case
  to `tools/check-placed.mjs`, which fails without one.
- **Limits**: a downloaded page speaks English as a whole, as before. (What a mark says to a screen reader, and why a chart cannot be drawn yet, speak the reader's language since step HF11, below.)
- **Checks**: the presses of F557, F534, F542 and F529; `tests/test_wordsonce.py`; `tools/check-placed.mjs` (`tests/test_placed.py`).

## What a chart says, and a sentence with a name in it (step HF11, 25 December 2026, points F580 and F587; decisions 10112 and 10113)
- **What a mark says to a screen reader is put together of its name and its lines** (`PORTAL.kpiHost.card`, `_says` on the mark): each goes through the list by itself, as on the card over the mark (`tSays` in `templates/shell/speak.js`), never one frame laid over
  all of it. **A title or a line that holds a name of the data beside a figure or a word of the app is handed over as a list of its parts** (`["Open", " ", "395 worth"]`, `[X.pct(v), " of ", name]`), a part a text of its own on the card too: so a member called "Open" or
  "Sales by month" stays as it is written and the app's words beside it are always said, never half a sentence. A new form's card does the same (`X.tipOn`); a fixed word handed over so stands in the list by itself, also where a frame knew it with a figure behind it ("Total of those shown", said once a member is switched off in the legend). Before, "Jan 2026: 182,847 Sales, Click to show only this" fitted no frame and stayed English on every form (decision 10112). The dashboard, a slide, the show; a downloaded page is in English whole, as it was, so its marks are too.
- **Why a chart cannot be drawn yet** stands in the list for every form, with "Change or remove it from its menu."; a new reason of `fits` (`widgets/lines.js`) adds its line there.
- **A sentence that names a thing** ("“Sales by month” was removed. Undo puts it back.") is a frame with the name in quotation marks: the name stays as it was typed. A name the app makes up of a chart's figures is said as the tile's head reads
  (`saidOf` in `widgets/heads.js`; decision 10113).
- **A sentence said in the reader's language with a name set beside it** ("Retiré : Sales by month") is handed over as said: `sayOwn` of the editing screen (`PORTAL.said.say(words, { own: true })`, `templates/said.js`), whose line is never read again. The place that says it knows it, never a
  guess from its first words: "Montant : cliquer pour trier" and an idea's "Goal: applied to ..." begin with words of the list too. Before, it became "Sales par mois". Every sentence put together by `colon(` goes through `sayOwn`.
- **A name of several words is never cut by a frame**: under a place that says whose words stand in it, the name is one thing to every frame (since step LN1 `names` and `tHeld` in `speak.js`; before, `tWhole`): "Choose the colour of Sales by month" is "Choisir la couleur de Sales by month",
  not "... de Sales par mois". A figure with what is counted by a column's name ("395 sales by month") stays whole; "3 country values" is "3 valeurs de country", its "values" being the app's.
- **Checked** by `tools/check-says.mjs` (`tests/test_says.py`): every form of `tools/charts-file.js` and every chart that cannot be drawn, on a dashboard, a slide and in the show, and the sentences; drawn
  from data whose names read like the app's words ("Open", "Sales by month", "goal 60", "12 values", "All of the lines", a column "Hours by shop"). It fails on a name that changed, on a word left in English and on a sentence translated by half: a word is known when the list or a frame holds it in that language. The presses of F580 and F587.
- **The show's words stand beside the show (step SW2, point F429; decision 6139)**: `templates/present/words.js`, a part of the show, hands its French and Spanish to the one dictionary (`PORTAL.shell.lang.more`): the bar, the options, the transitions, the list of slides, the notes, the pen, the presenter's window, what is said at the foot, and every hover.
  They come after the first screen, with the show. Every one of them had stayed English. A frame that holds a slide's name is flagged `"own"`. The walk's block "SW2" opens every part of the show in English and in French or Spanish side by side and fails on a word that stands the same in both,
  but for names and the few words both write alike (Transitions, Notes, Zoom). A downloaded presentation is in English, its show with it, as every downloaded file.

## French and Spanish say everything, and never translate a person's own words (step LN1, 26 December 2026; F25, F321, F422, F441, F470, F486, F493, F505, F566, F615, F624, F639, F641, F648, F678, F717, F732, F751; decisions 6149 to 6152)
- **One rule and one mark for a person's names.** A place where one stands says so: `PORTAL.shell.lang.named(node, name or a list of them)` (on hover and in a sentence too; a third word `true`: on that node alone, never on what stands in it), `own(node, words)` for the
  words of a data set, `translate="no"` for a text that is a name alone, `raw` on a line of the editing screen's menu, `own` on a line of `PORTAL.menu`, `mine` on a row of the panel's tiles and buttons, `{ own: words }` as the summary of a card. A sentence made for a window or a label is
  `lang.say(sentence, names)`. A new list of columns, members, slides, steps, looks, controllers, sections or tabs carries one of them.
- **A name of several words is one thing to every frame** (`names`, `tHeld` in `templates/shell/speak.js`): before a sentence is looked up each such name in it is held by one sign, and written back once it is said. So "Sales by month by month" is "Sales by month par mois" and
  "3 ideas: Sales by month" keeps the column, wherever the name stands and however many there are.
- **What is given out in the reader's language is not read again** (`said`): what `lang.t` answers and what `colon` puts together (decision 6150). **An attribute changed under `translate="no"` is left alone**, as a text there is. **A drawing copied node by node** goes through `lang.like(copy, of)`, so it keeps whose words stand in it.
- **A sentence a place says itself turns with the language** (F566): `lang.told(node, say)`: said now and again at each change of the language, and as the languages' words come after the page (step FF3) (a chart's notice, the marker of its ideas). A name the app gave is taken in English by `lang.plain(node)`, never as it reads now.
- **The titles the app makes** (F624, F648): "minus", "times", "as a percent of", "against", "and", "per", the calculations after a comma are frames flagged `"all"`: only where each part is a word of the app or a name of the data that stands there, so a name such as "Ten minus two" elsewhere stays.
- **A month is written small in French and Spanish** ("déc. 1,212"), with a capital only where it begins a sentence that ends with its full stop (decision 6151; `MONTH1`).
- **What the app names in the data is named in the reader's language as it is made, and keeps that name** (decision 6149): what is in no group of a column of one's own (Autre, Otro) and its ranges ("Moins de 100", kept as `nl` on the column; `PORTAL.sources.ranges`), so a chart, a filter and a file say the same. A column made before keeps its English names.
- **Words**: The show is Le diaporama; a file of figures is "en tableur", "como hoja de cálculo", never a product's name (F732); Across is Horizontal in both; Stands apart is Se tient à part, Va aparte, everywhere; the date of the card Number's samples reads in the language, before 1900 too (F441), a day in a cell of a sheet stays as its form writes it (decision 6152).
- **Checked** by `tools/check-ownwords.mjs` (`tests/test_ownwords.py`): made-up names are given a false translation in the word list, and fourteen places with their menus are opened in both languages (the show's Dive in, a dashboard's steps and the list of everything among them; a column and a file whose names begin "Copy of"; a field's grey hint); a name put through the list, or cut by a frame, fails. And by the presses of the points.
- **A field a person types in carries `translate="no"`, its grey hint with it**: the place hands the hint said already (`place: function () { return lang.t(…); }`).
- **Limits**: a title the app makes writes the first letter of a column small, as it always did in English ("Worth par sales by month"); a downloaded file speaks English whole; "Q4 1899" stays; a name in a place where the app does not know whose it is stays English beside the app's words.
