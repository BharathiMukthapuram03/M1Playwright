import { test,expect} from "@playwright/test";
import CommonData from "../../Data/commonData.json";
import XLSX from "xlsx"
import path from "node:path"
let file_path= path.join(__dirname,"../../Data/TestData.xlsx")
test("create lead", async ({ page }) => {
   //! reading Excel file
    let workbook=  XLSX.readFile(file_path)
    console.log(workbook.SheetNames)
    // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
    let sheet= workbook.Sheets[workbook.SheetNames[2]] //! by using index
    let Data= XLSX.utils.sheet_to_json(sheet,{header:1})
    console.log(Data)
    for(let data of Data){
  // login into application
  await page.goto(CommonData.url);
  await page.locator('[name="user_name"]').fill(CommonData.username);
  await page.locator('[name="user_password"]').fill(CommonData.password);
  await page.locator("#submitButton").click();
  // ->click on Leads link
  await page.locator("//a[text()='Leads']").click();
  //->click on create lead lookup image
  await page.getByAltText("Create Lead...").click();
  //->Enter FirstName,LastName and companyName
  let First_name =data[0]
  let Last_name = data[1]
  let companyName = data[2];
  await page.locator('[name="salutationtyp"]').selectOption("Ms.");
  await page.locator('[name="firstname"]').fill(First_name);
  await page.locator('[name="lastname"]').fill(Last_name);
  await page.locator('[name="company"]').fill(companyName);
  // ->click on save Btn
  await page.locator('(//input[@value="  Save  "])[2]').click();
  //->verify whether the Lead is created with LastName and CompanyName in Lead Information page
  await expect(page.locator('[id="dtlview_First Name"]')).toHaveText(First_name)
  await expect(page.locator('[id="dtlview_Last Name"]')).toHaveText(Last_name)
  await expect(page.locator('[id="dtlview_Company"]')).toHaveText(companyName);
  //  Logout from the application.
  await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  await page.getByText("Sign Out").click();
  await page.waitForTimeout(2000);
    }
});
