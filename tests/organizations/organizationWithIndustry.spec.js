import {test,expect} from "@playwright/test"
import XLSX from "xlsx"
import path from "node:path"
import "../../Hooks/hooks.js"
import {page} from "../../Hooks/hooks.js"
let file_path= path.join(__dirname,"../../Data/TestData.xlsx")
    //! reading Excel file
test("create industry", async({page})=>{
  // login into application
  let workbook = XLSX.readFile(file_path);
  console.log(workbook.SheetNames);
  // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
  let sheet = workbook.Sheets[workbook.SheetNames[3]]; //! by using index
  let Data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  console.log(Data);
  for (let data of Data) {
    // click on organizations link
    await page.getByRole("link", { name: "Organizations",exact:true}).first().click();
    // click on create organization lookup image
    await page.locator('[alt="Create Organization..."]').click();
    // Enter organisation name
    let org = data[0] + Math.floor(Math.random() * 1000);
    await page.locator('[name="accountname"]').fill(org);
    // ->select industry from industry dropdown
    let industry_name = data[1];
    await page.locator('[name="industry"]').selectOption(industry_name);
    // ->select type from type dropdown
    let type = data[2];
    await page.locator('[name="accounttype"]').selectOption(type);
    // ->click on save Btn
    await page.locator('(//input[@value="  Save  "])[2]').click();
    // ->verify whether the organization is created in Organization Information page
    await expect(page.locator('[id="dtlview_Organization Name"]')).toHaveText(org);
    await expect(page.locator('[id="dtlview_Industry"]')).toHaveText(industry_name);
    await expect(page.locator('[id="dtlview_Type"]')).toHaveText(type);
    //  Logout from the application.
  }
  await page.waitForTimeout(3000)
})
test("create organization", async ({page}) => {
  // click on organizations link
  await page.getByRole("link", { name: "Organizations",exact:true}).first().click();
  // click on create organization lookup image
  await page.locator('[alt="Create Organization..."]').click();
  // Enter organisation name
  let org = "Vtiger" + Math.floor(Math.random() * 1000);
  await page.locator('[name="accountname"]').fill(org);
  // ->click on save Btn
  await page.locator('(//input[@value="  Save  "])[2]').click();
  // ->verify whether the organization is created in Organization Information page
  await expect(page.locator('[id="dtlview_Organization Name"]')).toHaveText(
    org,{timeout:10000}
  );
  //  Logout from the application.
  
});
