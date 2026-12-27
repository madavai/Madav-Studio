# The requirement for the fictional data (for the owner to read; the builder works from it after "start building")

The storyline is `storyline.md`. This page says what the eight files hold, exactly, so that the files can be built by a script
and checked without anyone deciding anything.

## 1. What is built
- **One script**, `tools/make-fictional.py`: Python, standard library only, a fixed seed, so the same script always writes the
  same bytes (as `tools/make-sample.py` does; reuse its workbook writer, do not write a second one).
- **Eight spreadsheets** (`.xlsx`, one sheet each, the header in row 1) in `sample/brenvo/files/`.
- **Nothing else**: no change to the app, to `data/`, `inbox/`, `sources/` or `site/`. Dashboards and presentations come after
  the owner has seen the files, and are made only with what a user of the studio can do.

## 2. The company (the same in every file)
An established maker of premium electric bicycles, in its fifth and sixth year. All names are invented (company, people,
dealers, suppliers, campaigns); no real company, person or product name (`tests/test_names.py`, `tests/test_oldnames.py` pass).
Countries and cities are real places.

| Thing | Values |
|---|---|
| Period | 1 January 2025 to 31 December 2026 |
| Money | Euros, without tax. Revenue about 127 million in 2025 and 150 million in 2026 (+18%) |
| Models | City (list price about 2,900), Touring (3,900), Cargo (5,400), and the flagship (6,800; on sale from March 2026). Each in 3 frame sizes and 4 colours. Plus accessories (battery, child seat, rack, helmet, lock, service plan): about 8% of revenue |
| Bicycles sold | About 37,000 in 2025, 42,000 in 2026 |
| Countries (14) | Germany, Netherlands, France, Belgium, Austria, Switzerland, Denmark, Sweden, Norway, United Kingdom, Italy, Spain; Poland and Portugal are new in 2026. Four regions: DACH, Benelux and France, Nordics and UK, South and East |
| Channels | Dealers (about 220, 62% of revenue in 2025), own showrooms (12, in large cities), online (22% in 2025, 31% by the fourth quarter of 2026), company fleets (leasing to employers) |
| Sites | Head office and design studio (Netherlands), Plant 1 (Portugal: 4 lines), Plant 2 (Poland: 3 lines), a service centre (Germany), the showrooms, sales offices |
| People | About 1,050 at the start of 2025, 1,200 at the end of 2026. Functions: Production, Quality, Supply chain, Engineering and design, Sales, Marketing, Customer service, Finance, People team, IT |
| Suppliers | About 40, in 9 part groups (battery, motor, frame, drivetrain, brakes, wheels, display and electronics, lights, packaging). Two battery suppliers; the second starts in July 2026 |

## 3. The story the figures must show
Each quarter of 2026 is compared with the same quarter of 2025. 2025 is steady: the usual season (bicycles sell from March to
September, a small rise in December), no surprise.

| Quarter of 2026 | In the figures |
|---|---|
| Q1 | Revenue +12% on Q1 2025. The flagship's campaign in March: marketing spend doubles that month, test rides triple, 1,900 pre-orders |
| Q2 | The battery supplier: from late April to June its deliveries are 9 to 20 days late and 6% of a batch fails inspection (usually 1%). Output is 22% under plan in May, the defect rate goes from 2.1% to 5.8%, delivery time to the customer from 9 to 24 days. Revenue only +3% on Q2 2025 although orders are up 20%: the backlog grows. Actual is under budget |
| Q3 | The second battery supplier from July; 85 people hired at Plant 2 (July, August). Output back to plan in August, above it in September. Service tickets peak in July (twice the usual, half of them battery), warranty cost three times the usual, the rating falls from 4.5 to 3.9 and is back to 4.4 in September. September is the best sales month. Revenue +24% |
| Q4 | Revenue +31% on Q4 2025. The flagship is a third of bicycle revenue; online is 31% of sales; defects at 1.7%, lower than a year before. Poland and Portugal together reach 4% of revenue |
| The year | Revenue +18%, gross profit share 34% (35% in 2025: the warranty cost), attrition 12% (16% in 2025), on-time delivery of suppliers 93% (95% in 2025) |

The files must agree with each other: the same dealers, models, countries, people and suppliers by the same names and IDs;
finance's revenue of a month is the sum of that month's sales orders; bicycles built are the bicycles sold plus the change in
stock; a service ticket names a model that was on sale before the ticket's date; headcount by month follows the joiners and
leavers of the people list.

## 4. The eight files
Every file: the date first; then the groupings (at most 16); then the figures (at most 12). These are the limits of a page from
a file. The header names are chosen so the app reads each column as meant without a question:
- a figure that must be **averaged** has a name the reader averages ("rate", "%", "price", "score", "days to", "hours to");
- a figure that must be **added up** has none of those words (so "Gross profit (EUR)", never "Margin");
- an ID column is named "... ID" (the reader then counts things, not rows); money carries "(EUR)" in its header.

### 4.1 `sales-orders.xlsx`: one row is one line of an order (about 90,000 rows)
Groupings: Order date, Order ID, Country, Region, City, Channel, Dealer (or the showroom, "Online", the fleet customer), Dealer
tier (Gold, Silver, Bronze; empty for other channels), Product line (Bicycle, Accessory), Product (for a bicycle: City, Touring,
Cargo or Flagship; for an accessory: Spare battery, Child seat, Rack, Helmet, Lock or Service plan), Bought with (the bicycle an
accessory was bought with; "-" for a bicycle and for an accessory bought alone), Frame size, Colour (both "-" for an accessory),
Customer type (Private, Business), Payment (Paid in full, Financed, Leased), Salesperson, Status (Delivered, Waiting, Returned).
That is 16 groupings, the most a page from a file takes.
Figures: Units, Revenue (EUR), Discount (EUR), Cost of goods (EUR), Gross profit (EUR), List price (EUR), Days to deliver.

### 4.2 `marketing.xlsx`: one row is a campaign in a country in a week (about 12,000 rows)
Groupings: Week starting, Campaign, Campaign type (Launch, Seasonal, Always on, Dealer event, Trade fair), Channel (Search,
Social, Video, Email, Print, Outdoor, Events, Partners), Country, Region, Model, Audience (Commuters, Families, Sport riders,
Employers), Objective (Awareness, Test rides, Orders), Agency.
Figures: Spend (EUR), Impressions, Website visits, Leads, Test rides booked, Test rides done, Orders, Revenue from orders (EUR).

### 4.3 `production.xlsx`: one row is a model on a line in a shift on a day (about 16,000 rows)
Groupings: Date, Plant, Line, Shift (Early, Late), Model, Frame size, Supervisor, Stop reason (None, Parts missing, Machine,
Changeover, Quality hold, Staffing), Main defect (None, Battery, Wiring, Paint, Frame weld, Brakes, Display).
Figures: Units planned, Units built, Units passed first time, Defects, Reworked, Scrapped, Downtime hours, Overtime hours,
Labour cost (EUR), Unit cost (EUR).

### 4.4 `supplier-deliveries.xlsx`: one row is one delivery of parts (about 18,000 rows)
Groupings: Delivery date, Delivery ID, Supplier, Supplier country, Part group, Part, Plant, Buyer, Transport (Road, Sea, Air,
Rail), On time (Yes, No), Inspection (Passed, Passed with remarks, Rejected).
Figures: Quantity ordered, Quantity delivered, Quantity rejected, Value (EUR), Average days late (0 for a delivery on time; named
so that the reader averages it), Lead time in days, Unit price (EUR).

### 4.5 `service-tickets.xlsx`: one row is one ticket (about 40,000 rows)
Groupings: Opened date, Ticket ID, Country, Region, Channel it came by (Dealer, Phone, Email, Chat, App), Model, Issue group
(Battery, Motor, Display, Brakes, Delivery, Order and invoice, Accessories, Other), Issue, Priority (Low, Normal, High, Urgent),
Under warranty (Yes, No), Workshop (the dealer, or the service centre), Team, Status (Solved, Open, Escalated), Opened weekday,
Opened hour band (Morning, Midday, Afternoon, Evening).
Figures: Hours to first reply, Days to resolve, Warranty cost (EUR), Parts cost (EUR), Customer rating score (1 to 5; every ticket
is rated, since the reader counts an empty cell as 0 in an average), Reopened (0 or 1).

### 4.6 `people.xlsx`: one row is one person, whoever worked there in the two years (about 1,500 rows)
Groupings: Join date, Person ID, Name, Site, Country, Function, Team, Role, Level (Operator, Specialist, Senior, Lead, Manager,
Director), Contract (Permanent, Fixed term, Agency), Working time (Full time, Part time), Gender, Age band, Manager, Status
(Active, Left), Leave reason (empty, Resigned, End of contract, Retired, Dismissed).
Age bands are written 18-24, 25-34, 35-44, 45-54 and 55+ (the reader takes "25 to 34" or "Under 25" for a number).
Figures: Yearly salary (EUR) (not "Salary (EUR a year)": the word "year" makes the reader take a column for one that names
something), Tenure in years (average), Leave date kept as a second date column (the reader leaves it out of
the page; it is there for the people-by-month file to agree with).

### 4.7 `people-by-month.xlsx`: one row is one person in one month they worked (about 27,000 rows)
Groupings: Month, Person ID, Site, Country, Function, Team, Level, Contract, Gender, Age band.
Figures: Headcount (1), Joined (0 or 1), Left (0 or 1), Training hours, Sick days, Overtime hours, Salary cost (EUR),
Engagement score (1 to 10; a monthly pulse, given by every person every month, since the reader counts an empty cell as 0 in an
average: about 7.1 in 2025, about 6.6 at Plant 2 and in Customer service from June to August 2026, 7.4 by December 2026).

### 4.8 `finance.xlsx`: one row is an account of a department in a month (about 5,000 rows)
Groupings: Month, Department (the ten functions), Site, Account group (Revenue, Cost of goods, Marketing, People, Logistics,
Warranty, Research and development, Administration), Account, Kind (Income, Cost), Quarter of the year (2025 Q1 ... 2026 Q4; "Quarter" alone would be read as a figure, since the reader takes
"2025 Q1" for the number 20251).
Figures: Budget (EUR), Actual (EUR), Forecast (EUR), Twelve months earlier (EUR) (last year's actual of the same month; not
"Last year", for the word "year").

## 5. How realistic it must be
- No round or tidy numbers: prices with discounts by dealer tier, odd quantities, weekends without production, holidays in August
  and at the end of December, fewer tickets on Sundays.
- The usual mess of a real export in small doses, so the reader's rules are shown working: a few empty cells (no dealer tier
  outside the dealers, no leave date for those still there; never in a figure that is averaged), names with accents, one long text column (the ticket's issue).
- Sizes follow a real company's: a few dealers sell much and many sell little; Germany and the Netherlands are half of revenue;
  the City model sells most by units, the flagship earns most per bicycle.
- Every grouping has few enough values to read (a region: 4; a model: 4; a dealer: about 220) and none has only one.

## 6. How the builder checks its work (and reports the figures, not "it works")
1. The script run twice writes the same bytes.
2. Each file is read by the app's own reader for a file of any shape (`templates/ingest.js`, as `tools/check-parts.mjs` runs it
   in Node): every column gets the kind meant in section 4 (month, grouping, sum, average), nothing is switched off, no row is
   dropped; the row counts are reported.
3. The story of section 3 is recomputed from the files and reported as a table: each quarter's revenue against the same quarter
   of 2025, May's output against plan, the defect rate by quarter, the July ticket peak, attrition by year. A figure more than
   two points from section 3 is a failure.
4. The agreements of section 3 (finance against sales, headcount against the people list, stock) are recomputed and reported.
5. `python3 -m unittest discover -s tests` passes; the files total under 25 MB.
6. Committed on `claude/fictional-data` and pushed; nothing merged.

## 7. Not in this step
- Dashboards and presentations (next, after the owner has seen the files).
- The map of a page from a file (a known gap, with the coordinator).
- How a new user meets the examples at first open (the owner: "Decide later").
- The company's name and logo (asked of the owner before the dashboards are made).
