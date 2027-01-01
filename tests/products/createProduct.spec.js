import { test,expect } from "@playwright/test";

test("create Product", async ({ page }) => {
  // login into application
  await page.goto("/");
  await page.locator('[name="user_name"]').fill("admin");
  await page.locator('[name="user_passwor"]').fill("admin");
  await page.locator("#submitButton").click();
  // ->click on products link
  await page.locator("//a[text()='Products']").click();
  // await page.pause()
  // ->click on create product lookup image
  await page.getByAltText("Create Product...").click();
  let product = "mango";
  // ->Enter product name
  await page.locator('[name="productname"]').fill(product);
  // ->click on save Btn
  await page.locator('(//input[@value="  Save  "])[2]').click();
  //->verify whether the product is created in product Information page
  await expect(page.locator('[id="dtlview_Product Name"]')).toHaveText(product)
  //  Logout from the application.
  await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  await page.getByText("Sign Out").click();
  await page.waitForTimeout(2000);
});
