// The design theme the app's built-in sample content gives a new browser (its id "tsample0") taken out of the showcase, so the example
// is fully fictional: Settings > Design themes > Manage themes…, its row's Rename (a neutral name, so the activity line of its removal
// names no one), then its row's Remove this theme. Brenvo stays the default. The list is read after, by what shows.
const L = require("./lib.js");
const ID = "tsample0";

async function run(page) {
  await L.edit(page, false);
  await page.click("#portal-settings"); await page.waitForTimeout(400);
  await page.click("#set-company"); await page.waitForTimeout(300);
  await page.click("#set-company-manage"); await page.waitForTimeout(800);
  const rows = () => page.locator("#th-win li.th-row").evaluateAll((l) => l.map((r) => r.getAttribute("data-id") + (r.classList.contains("def") ? " (default)" : "")));
  console.log("themes before:", (await rows()).join(", "));
  const row = page.locator('#th-win li.th-row[data-id="' + ID + '"]');
  if (!(await row.count())) { console.log("no such theme: nothing to remove"); }
  else {
    await row.locator("button.th-ren").click(); await page.waitForTimeout(300);
    const inp = row.locator('input[type="text"]'); await inp.fill("Sample theme"); await inp.press("Enter"); await page.waitForTimeout(500);
    const x = page.locator('#th-win li.th-row[data-id="' + ID + '"] button.th-x');
    if (await x.isDisabled()) L.CANNOT.push(["Design themes", "the sample content's theme", "its Remove this theme is off (it is the default)"]);
    else { await x.click(); await page.waitForTimeout(1200); }
  }
  console.log("themes after:", (await rows()).join(", "));
  if (await page.locator('#th-win li.th-row[data-id="' + ID + '"]').count()) L.CANNOT.push(["Design themes", "the sample content's theme", "still listed after Remove this theme"]);
  await page.locator("#th-win button", { hasText: /^Close$/ }).first().click(); await page.waitForTimeout(500);
}
module.exports = { run };
