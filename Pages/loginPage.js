class loginPage{
    constructor(page){
        this.page=page
        this.userName='[name="user_name"]'
        this.password = '[name="user_password"]';
        this.loginButton = "#submitButton";
    }
    async Login(UN,PW){
        await this.page.locator(this.userName).fill(UN)
        await this.page.locator(this.password).fill(PW)
        await this.page.locator(this.loginButton).click()
    }
}
export default loginPage