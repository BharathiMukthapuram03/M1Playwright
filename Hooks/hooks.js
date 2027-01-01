import { test } from "@playwright/test";
import CommonData from "../Data/commonData.json";
  let context;
  let page;
test.beforeAll(async({browser})=>{
    context=await browser.newContext()
    page=await context.newPage()
    await page.goto(CommonData.url);
    await page.locator('[name="user_name"]').fill(CommonData.username);
    await page.locator('[name="user_password"]').fill(CommonData.password);
    await page.locator("#submitButton").click();
})
test.afterAll(async()=>{
    await page.locator('[src="themes/softed/images/user.PNG"]').hover();
    await page.getByText("Sign Out").click();
    await page.waitForTimeout(2000);
})
export {page}
test.beforeEach(async ({ page }) => {
  await page.goto(CommonData.url);
  await page.locator('[name="user_name"]').fill(CommonData.username);
  await page.locator('[name="user_password"]').fill(CommonData.password);
  await page.locator("#submitButton").click();
});

test.afterEach(async ({page}) => {
  await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  await page.getByText("Sign Out").click();
  await page.waitForTimeout(2000);
});