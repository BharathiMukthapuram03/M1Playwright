import { expect } from "@playwright/test";
class CampaignInformation{
    constructor(page){
        this.page=page
        this.campaignName = '[id="dtlview_Campaign Name"]';
    }
    async verification(CN){
        await expect(this.page.locator(this.campaignName)).toHaveText(CN)
    }
}
export default CampaignInformation