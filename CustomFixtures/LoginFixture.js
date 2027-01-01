import {test as base}  from "@playwright/test"
import CommonData from "../Data/commonData.json"

export const test= base.extend({
    Login:async({page},use)=>{
      await page.goto(CommonData.url);
      await page.locator('[name="user_name"]').fill(CommonData.username);
      await page.locator('[name="user_password"]').fill(CommonData.password);
      await page.locator("#submitButton").click();
      await use(page)
    }
})
export {expect} from "@playwright/test"

