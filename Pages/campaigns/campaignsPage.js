class createCampaign{
    constructor(page){
        this.page=page
        this.lookup = '[alt="Create Campaign..."]';
    }
    async LookUp(){
        await this.page.locator(this.lookup).click()
    }
}
export default createCampaign