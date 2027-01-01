// import { test ,expect} from "@playwright/test";

// test("create campaign", async ({ page }) => {
//   // login into application
//   await page.goto("http://49.249.29.4:8888/");
//   await page.locator('[name="user_name"]').fill("admin");
//   await page.locator('[name="user_password"]').fill("admin");
//   await page.locator("#submitButton").click();
//   // ->mouseOverOn more Link
//   await page.locator('//a[text()="More"]').hover();
//   // ->click on campaigns
//   await page.locator('[name="Campaigns"]').click();
//   // ->click on create campaign lookup image
//   await page.locator('[alt="Create Campaign..."]').click();
//   // ->Enter campaignName
//   let campaignname = "campaign1";
//   await page.locator('[name="campaignname"]').fill(campaignname);
//   // ->click on save Btn
//   await page.locator('(//input[@value="  Save  "])[2]').click();
//   // ->verifying campaign is created or not
//  await expect(page.locator('[id="dtlview_Campaign Name"]')).toHaveText(campaignname)
//   //  Logout from the application.
//   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
//   await page.getByText("Sign Out").click();
//   await page.waitForTimeout(2000);
// });

// //! DDT with JSON
// import { test, expect } from "@playwright/test";
// import CommonData from "../../Data/commonData.json"
// test("create campaign", async ({ page }) => {
//   // login into application
//   await page.goto(CommonData.url);
//   await page.locator('[name="user_name"]').fill(CommonData.username);
//   await page.locator('[name="user_password"]').fill(CommonData.password);
//   await page.locator("#submitButton").click();
//   // ->mouseOverOn more Link
//   await page.locator('//a[text()="More"]').hover();
//   // ->click on campaigns
//   await page.locator('[name="Campaigns"]').click();
//   // ->click on create campaign lookup image
//   await page.locator('[alt="Create Campaign..."]').click();
//   // ->Enter campaignName
//   let campaignname = "campaign1";
//   await page.locator('[name="campaignname"]').fill(campaignname);
//   // ->click on save Btn
//   await page.locator('(//input[@value="  Save  "])[2]').click();
//   // ->verifying campaign is created or not
//   await expect(page.locator('[id="dtlview_Campaign Name"]')).toHaveText(
//     campaignname,
//   );
//   //  Logout from the application.
//   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
//   await page.getByText("Sign Out").click();
//   await page.waitForTimeout(2000);
// });

// //! DDT with Excel
// import { test, expect } from "@playwright/test";
// import CommonData from "../../Data/commonData.json"
// import XLSX from "xlsx"
// import path from "node:path"
// let file_path= path.join(__dirname,"../../Data/TestData.xlsx")
// test("create campaign", async ({ page }) => {
//   //! reading Excel file
//   let workbook=  XLSX.readFile(file_path)
//   console.log(workbook.SheetNames)
//   // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
//   let sheet= workbook.Sheets[workbook.SheetNames[0]] //! by using index
//   let Data= XLSX.utils.sheet_to_json(sheet,{header:1})
//   console.log(Data)
//   // login into application
//   for(let data of Data){
//   await page.goto(CommonData.url);
//   await page.locator('[name="user_name"]').fill(CommonData.username);
//   await page.locator('[name="user_password"]').fill(CommonData.password);
//   await page.locator("#submitButton").click();
//   // ->mouseOverOn more Link
//   await page.locator('//a[text()="More"]').hover();
//   // ->click on campaigns
//   await page.locator('[name="Campaigns"]').click();
//   // ->click on create campaign lookup image
//   await page.locator('[alt="Create Campaign..."]').click();
//   // ->Enter campaignName
//   let campaignname = data[0]
//   await page.locator('[name="campaignname"]').fill(campaignname);
//   // ->click on save Btn
//   await page.locator('(//input[@value="  Save  "])[2]').click();
//   // ->verifying campaign is created or not
//   await expect(page.locator('[id="dtlview_Campaign Name"]')).toHaveText(
//     campaignname,
//   );
//   //  Logout from the application.
//   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
//   await page.getByText("Sign Out").click();
//   await page.waitForTimeout(2000);
// }
// });


//! POM->Page Object Model

// import { test, expect } from "@playwright/test";
// import CommonData from "../../Data/commonData.json"
// import XLSX from "xlsx"
// import path from "node:path"
// import loginPage  from "../../Pages/loginPage.js";
// import homePage from "../../Pages/homePage.js"
// import Campaign from "../../Pages/campaigns/campaignsPage.js";
// import createCampaign from "../../Pages/campaigns/createCampaignsPage.js"
// import CampaignInformation from "../../Pages/campaigns/campaignInformationPage.js";
// import Logout from "../../Pages/logoutPage.js"
// let file_path= path.join(__dirname,"../../Data/TestData.xlsx")

// test("create campaign", async ({ page }) => {
//   //! reading Excel file
//   let workbook=  XLSX.readFile(file_path)
//   console.log(workbook.SheetNames)
//   // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
//   let sheet= workbook.Sheets[workbook.SheetNames[0]] //! by using index
//   let Data= XLSX.utils.sheet_to_json(sheet,{header:1})
//   console.log(Data)
//   // login into application
//   for(let data of Data){
//     await page.goto(CommonData.url);
//     let login = new loginPage(page);
//     await login.Login(CommonData.username, CommonData.password);
//     // ->mouseOverOn more Link
//     // ->click on campaigns
//     let homepage = new homePage(page);
//     await homepage.gotoCampaigns();
//     // ->click on create campaign lookup image
//     let lookUp = new Campaign(page);
//     await lookUp.LookUp();
//     // ->Enter campaignName
//     // ->click on save Btn
//     let campaignname = data[0];
//     let campaignCreation = new createCampaign(page);
//     await campaignCreation.CreateCampaign(campaignname);
//     // ->verifying campaign is created or not
//     let campaignInfo=new CampaignInformation(page)
//     await campaignInfo.verification(campaignname)
//     //  Logout from the application.
//     let LogOut=new Logout(page)
//     await LogOut.logout()
//   }
// });

// //! Utilities
// import { test, expect } from "@playwright/test";
// import CommonData from "../../Data/commonData.json";
// import XLSX from "xlsx";
// import path from "node:path";
// import loginPage from "../../Pages/loginPage.js";
// import homePage from "../../Pages/homePage.js";
// import Campaign from "../../Pages/campaigns/campaignsPage.js";
// import createCampaign from "../../Pages/campaigns/createCampaignsPage.js";
// import CampaignInformation from "../../Pages/campaigns/campaignInformationPage.js";
// import Logout from "../../Pages/logoutPage.js";
// import excelUtility from "../../Utilities/ExcelUtility.js";
// let file_path = path.join(__dirname, "../../Data/TestData.xlsx");

// test("create campaign", async ({ page }) => {
//   //! reading Excel file
//   let Data=excelUtility(file_path,0)
//   // login into application
//   for (let data of Data) {
//     await page.goto(CommonData.url);
//     let login = new loginPage(page);
//     await login.Login(CommonData.username, CommonData.password);
//     // ->mouseOverOn more Link
//     // ->click on campaigns
//     let homepage = new homePage(page);
//     await homepage.gotoCampaigns();
//     // ->click on create campaign lookup image
//     let lookUp = new Campaign(page);
//     await lookUp.LookUp();
//     // ->Enter campaignName
//     // ->click on save Btn
//     let campaignname = data[0];
//     let campaignCreation = new createCampaign(page);
//     await campaignCreation.CreateCampaign(campaignname);
//     // ->verifying campaign is created or not
//     let campaignInfo = new CampaignInformation(page);
//     await campaignInfo.verification(campaignname);
//     //  Logout from the application.
//     let LogOut = new Logout(page);
//     await LogOut.logout();
//   }
// });


//! Custom Fixtures
import {test,expect} from "../../CustomFixtures/LoginFixture.js"
import path from "node:path";
import homePage from "../../Pages/homePage.js";
import Campaign from "../../Pages/campaigns/campaignsPage.js";
import createCampaign from "../../Pages/campaigns/createCampaignsPage.js";
import CampaignInformation from "../../Pages/campaigns/campaignInformationPage.js";
import Logout from "../../Pages/logoutPage.js";
import excelUtility from "../../Utilities/ExcelUtility.js";
let file_path = path.join(__dirname, "../../Data/TestData.xlsx");
let Data = excelUtility(file_path, 0);

test("create campaign", async ({ page,Login }) => {
  //! reading Excel file
  // login into application
    // ->mouseOverOn more Link
    // ->click on campaigns
for (let data of Data) {

    let homepage = new homePage(page);
    await homepage.gotoCampaigns();
    // ->click on create campaign lookup image
    let lookUp = new Campaign(page);
    await lookUp.LookUp();
    // ->Enter campaignName
    // ->click on save Btn
    let campaignname = data[0];
    let campaignCreation = new createCampaign(page);
    await campaignCreation.CreateCampaign(campaignname);
    // ->verifying campaign is created or not
    let campaignInfo = new CampaignInformation(page);
    await campaignInfo.verification(campaignname);
    //  Logout from the application.
}
    let LogOut = new Logout(page);
    await LogOut.logout();

});

test("create lead",async({page})=>{
    console.log("lead created")
})