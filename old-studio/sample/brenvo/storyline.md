# The storyline (draft for the owner; nothing built)

**The company** (working name to be chosen): a maker of premium electric bicycles. Mid-size: about 1,200 people, two plants, a
design studio, 14 countries, about 220 dealers and 12 showrooms of its own, about 150 million euros a year. Four models: a city
bicycle, a touring bicycle, a cargo bicycle, and the new flagship launched in March 2026.

An established company: it has been running for five years; nothing here tells how it was founded or introduces it. Every
dashboard and presentation shows performance.

**The data**: January 2025 to December 2026, line level, about 250,000 rows in eight files. **2026 is the year in focus, read
quarter by quarter; 2025 is there for comparison** (the same quarter last year, the year before in full).

## The year 2026, quarter by quarter (each set against the same quarter of 2025)
| Quarter | What happens | Where a user sees it |
|---|---|---|
| Q1 | A strong start: the flagship model reaches the dealers in March with the largest campaign of the year; test rides and pre-orders jump | Marketing, Sales |
| Q2 | A battery supplier delivers late and a batch has faults: output falls under plan, defects and delivery times rise; the weakest quarter | Production, Suppliers, Finance |
| Q3 | Recovery: a second supplier, a hiring wave at the second plant; service tickets and warranty cost peak, then fall; September is the best sales month | Service, People, Sales |
| Q4 | The best quarter: the flagship is a third of revenue, online passes 30% of sales | Sales, Marketing |
| The year | Revenue up 18% on 2025, defects lower than a year before, attrition down from 16% to 12% | Executive overview |

## The eight files and their dashboards
| File (one row is) | Its question | Charts it shows off |
|---|---|---|
| Sales orders (an order line) | What sells, where, through whom? | Area by model, stacked columns by channel, treemap, top 10 dealers, pareto, forecast |
| Marketing (a campaign, country, week) | What does a euro of campaign bring? | Funnel (visit, test ride, order), combo, radar by channel, ring |
| Production (a line, shift, day) | Do we build to plan, and well? | Line with limit, heat (line by week), gauge, bullet, histogram, timeline |
| Supplier deliveries (a delivery) | Who delivers on time and to quality? | Scatter, bubble, box plot (days late), bars, colour rules |
| Service tickets (a ticket) | Are riders looked after? | Heat, whisker (days to resolve), stacked 100% by priority, slicer, score |
| People (a person; and a person a month) | Who are we, who joins, who leaves? | Columns (joiners, leavers), pie, sunburst (site, function), mix, pivot |
| Finance (a month, department, account) | Are we on budget? | Waterfall, bridge, columns against budget, table with colour rules |
| (all of them, linked) Executive overview | How did the year go? | Figures with targets, sparklines, scorecard, combo |

## The presentations (all performance reviews; each uses live charts of the dashboards)
1. **Annual performance review 2026**: the year against 2025: revenue, production, people.
2. **Quarterly business review** (one a quarter, the fourth shown in full): the quarter against the same quarter of 2025.
3. **Sales and marketing review**: countries, channels, dealers, models, campaigns and what they brought.
4. **Production and quality review**: output against plan, defects, suppliers, the second quarter's battery problem and its cost.
5. **People review**: headcount, hiring, attrition, training, by site and function.

## Known gap
A page made from a file cannot be a map today: the map form needs a grouping keyed `country`, and a file's groupings are keyed
`d0`, `d1`... (`templates/views/lib/widgets.js`, the map's rule). Sales by country on a map therefore needs a small change to the
app, handed to the coordinator; until then countries are shown as bars and treemaps.

## Kept ready for what is planned (sections 16 and 17)
Twenty-four months to play through time; a race of the four models; the funnel from visit to order; the flow from supplier to
plant to dealer; then (2025) and now (2026) on every dashboard.
