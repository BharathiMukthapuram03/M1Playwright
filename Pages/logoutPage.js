class Logout{
    constructor(page){
        this.page=page
        this.userIcon = '[src="themes/softed/images/user.PNG"]';
        this.signOut = "Sign Out";
    }
    async logout(){
        await this.page.locator(this.userIcon).hover()
        await this.page.getByText(this.signOut).click()
        await this.page.waitForTimeout(2000);
    }
}
export default Logout