---
paths:
  - "templates/assist.js"
  - "templates/assistant.json"
  - "functions/api/assist.js"
  - "engine/build/assist.py"
  - "tools/check-assist.mjs"
  - "tests/test_assist.py"
  - "docs/assistant-interface.md"
---

# The assistant

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/assist.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## A place for Madav.ai (the assistant)
- **The owner (7 December 2026, `docs/history/studio-plan.md`, piece 9; chosen**: no model is built; an assistant hands the app a description, the app shows it, and the reader draws it.
- **A description is values, never code**: It never changes what exists.
- **One entry point**: A presentation's card holds the row of themes; A tile on a slide of one's own.
- **Three ways in**: only from an origin listed in the company's settings.
- **The panel**: The conversation is kept per document; This is not the search the owner removed on 4 December.
- **The panel as the slides' right pane (step AS1, observation 289)**: one floating pane (`.fl-pane`, `.fl-ph`, never `.ed-pane`), its width by the one divider "assist-panel" (380 to half the window, kept), the app's mark at the top, on the bar's button and big and breathing in the middle; no line about who answers or being switched off ("Dont add any line").
- **What an assistant is told and its tools are one file**, `templates/assistant.json`: the page carries it (block `as-data`, `engine/build/assist.py`) and the build writes it beside the page (`site/assistant.json`) for the function. Change it there.
- **The person's own model in Madav (card 21)**: only in Madav's window (`inMadav`) and only through Madav's connector (`madav/madav-connector.js`, never changed here; the build writes it beside the page); one question that carries all the model may know (`brief`, 50,000 characters), the answer a description (`answerShape`, twelve levels at most); a no is Madav's own sentence as it is; what it is told is `alone` in `assistant.json`.
- **Claude at the web address**: off until the owner adds a secret named `ANTHROPIC_API_KEY` in Cloudflare.
- `tests/test_assist.py`, `tools/check-assist.mjs`, the walkthrough block "piece 9" and `tools/check-start.js` check it. Every new text of it speaks French and Spanish (`WORDS`, `PATS`; a card's line is a frame round the names).
- **Who asks the assistant is the store's own rule (plan step PF0)**: `who(request, env)`, one text in both functions; with the host's two settings set, no sound token, no answer and the key is not spent (`tools/check-assist.mjs`).
- **A meter on the owner's key (step SEC)**: `PER_DAY` or the plain setting `ASSIST_PER_DAY` per person and day, counted in the store under a hash, the hash sent as `metadata.user_id`, said in words past it; a tool's answer is words alone (`tools/check-assist.mjs`).
