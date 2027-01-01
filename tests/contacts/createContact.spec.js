// import { test,expect } from "@playwright/test";

// test("create product", async ({ page }) => {
//   // login into application
//   await page.goto("http://49.249.29.4:8888/");
//   await page.locator('[name="user_name"]').fill("admin");
//   await page.locator('[name="user_password"]').fill("admin");
//   await page.locator("#submitButton").click();
//   // ->click on Contacts link
//   await page.getByText("Contacts").click();
//   // ->click on create contact lookup image
//   await page.getByAltText("Create Contact...").click();
//   // ->Enter FirstName and LastName
//   let FN = "Bharathi";
//   await page.locator('[name="salutationtype"]').selectOption("Ms.");
//   await page.locator('[name="firstname"]').fill(FN);
//   let LN = "Mukthapuram";
//   await page.locator('[name="lastname"]').fill(LN);
//   // ->click on save Btn
//   await page.locator('(//input[@value="  Save  "])[2]').click();
//   // ->verify whether the Contact is created with firstName and LastName in Contact Information page
//   await expect(page.locator('[id="dtlview_First Name"]')).toHaveText(FN)
//   await expect(page.locator('[id="dtlview_Last Name"]')).toHaveText(LN)
//   //  Logout from the application.
//   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
//   await page.getByText("Sign Out").click();
//   await page.waitForTimeout(2000);
// });


//! DDT with JSON
// import { test, expect } from "@playwright/test";
// import CommonData from "../../Data/commonData.json"
// test("create product", async ({ page }) => {
//   // login into application
//   await page.goto(CommonData.url);
//   await page.locator('[name="user_name"]').fill(CommonData.username);
//   await page.locator('[name="user_password"]').fill(CommonData.password);
//   await page.locator("#submitButton").click();
//   // ->click on Contacts link
//   await page.getByText("Contacts").click();
//   // ->click on create contact lookup image
//   await page.getByAltText("Create Contact...").click();
//   // ->Enter FirstName and LastName
//   let FN = "Bharathi";
//   await page.locator('[name="salutationtype"]').selectOption("Ms.");
//   await page.locator('[name="firstname"]').fill(FN);
//   let LN = "Mukthapuram";
//   await page.locator('[name="lastname"]').fill(LN);
//   // ->click on save Btn
//   await page.locator('(//input[@value="  Save  "])[2]').click();
//   // ->verify whether the Contact is created with firstName and LastName in Contact Information page
//   await expect(page.locator('[id="dtlview_First Name"]')).toHaveText(FN);
//   await expect(page.locator('[id="dtlview_Last Name"]')).toHaveText(LN);
//   //  Logout from the application.
//   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
//   await page.getByText("Sign Out").click();
//   await page.waitForTimeout(2000);
// });


//! DDT with Excel

import { test, expect } from "@playwright/test";
import CommonData from "../../Data/commonData.json";
import XLSX from "xlsx"
import path from "node:path"
let file_path= path.join(__dirname,"../../Data/TestData.xlsx")
test("create product", async ({ page }) => {
  //! reading Excel file
    let workbook=  XLSX.readFile(file_path)
    console.log(workbook.SheetNames)
    // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
    let sheet= workbook.Sheets[workbook.SheetNames[1]] //! by using index
    let Data= XLSX.utils.sheet_to_json(sheet,{header:1})
    console.log(Data)
    for(let data of Data){
  // login into application
  await page.goto(CommonData.url);
  await page.locator('[name="user_name"]').fill(CommonData.username);
  await page.locator('[name="user_password"]').fill(CommonData.password);
  await page.locator("#submitButton").click();
  // ->click on Contacts link
  await page.getByRole("link", { name: "Contacts" }).click();
  // ->click on create contact lookup image
  await page.getByAltText("Create Contact...").click();
  // ->Enter FirstName and LastName
  let FN =data[0]
  await page.locator('[name="salutationtype"]').selectOption("Ms.");
  await page.locator('[name="firstname"]').fill(FN);
  let LN = data[1]
  await page.locator('[name="lastname"]').fill(LN);
  // ->click on save Btn
  await page.locator('(//input[@value="  Save  "])[2]').click();
  // ->verify whether the Contact is created with firstName and LastName in Contact Information page
  await expect(page.locator('[id="dtlview_First Name"]')).toHaveText(FN);
  await expect(page.locator('[id="dtlview_Last Name"]')).toHaveText(LN);
  //  Logout from the application.
  await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  await page.getByText("Sign Out").click();
  await page.waitForTimeout(2000);
    }
});

