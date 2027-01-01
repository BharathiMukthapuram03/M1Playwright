import { test,expect } from "@playwright/test";

test("create organization", async ({ page }) => {
  // login into application
  await page.goto("http://49.249.29.4:8888/");
  await page.locator('[name="user_name"]').fill("admin");
  await page.locator('[name="user_password"]').fill("admin");
  await page.locator("#submitButton").click();
  // click on organizations link
  await page.getByText("Organizations").click();
  // click on create organization lookup image
  await page.locator('[alt="Create Organization..."]').click();
  // Enter organisation name
  let org = "Vtiger" + Math.floor(Math.random() * 1000);
  await page.locator('[name="accountname"]').fill(org);
  // ->click on save Btn
  await page.locator('(//input[@value="  Save  "])[2]').click();
  // ->verify whether the organization is created in Organization Information page
  await expect(page.locator('[id="dtlview_Organization Name"]')).toHaveText(org)
  //  Logout from the application.
  await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  await page.getByText("Sign Out").click();
  await page.waitForTimeout(2000);
});
