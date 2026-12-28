# What is not in TypeScript

Everything. The project holds 2,140 files and none of them is written in TypeScript.

## What the code is written in today

| Written in | What | Files | Lines | What the move does with it |
|---|---|---|---|---|
| JavaScript | The page code: everything a person sees and uses | 308 | 113,739 | Converted to TypeScript as each script moves into its part |
| JavaScript | What runs at the web address | 2 | 1,464 | Converted as it moves |
| JavaScript | The checks and helper tools | 237 | 76,198 | Converted, so the checks keep protecting the move |
| JavaScript | Sample content and small scripts elsewhere | 55 | 6,683 | Converted or kept as content, script by script |
| Python | The page builder | 43 | 6,452 | Written again in TypeScript, last (step 6 of the plan) |
| Python | The unit checks | 212 | 19,451 | Not in the plan yet: they must be written again in TypeScript, or kept in Python until the end |
| Python | Helper tools | 20 | 5,303 | Written again or dropped, tool by tool |
| Python | Sample content makers and small scripts elsewhere | 25 | 1,704 | Written again or dropped |
| Stylesheets | The look of the app | 4 | 7,819 | They stay stylesheets. TypeScript does not replace them |
| The page itself | The one page everything is put into | 1 | 494 | It stays a page |

## One language: TypeScript

Decided by the owner on 26 December 2026. The app, the page builder, what runs at the web address, and the checks. A script becomes TypeScript as it moves into its part.
