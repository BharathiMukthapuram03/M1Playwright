class homePage{
    constructor(page){
        this.page=page
        this.more = '//a[text()="More"]';
        this.campaigns = '[name="Campaigns"]';
        this.leads = "//a[text()='Leads']";
        this.contacts="link", { name: "Contacts" }
        this.organizations = "link", { name: "Organizations" }
        this.products = "//a[text()='Products']";
    }
    async gotoCampaigns(){
        await this.page.locator(this.more).hover()
        await this.page.locator(this.campaigns).click()
    }
    async gotoProducts(){
        await this.page.locator(this.products).click()
    }
    async gotoLeads(){
        await this.page.locator(this.leads).click()
    }
    async gotoContacts(){
        await this.page.getByRole(this.contacts).click()
    }
    async gotoOrganizations(){
        await this.page.getByRole(this.organizations).click()
    }
}
export default homePage