const BasePage = require('./BasePage')

class LoginPage extends BasePage {
    get txtUserName() { return '#user-name' }
    get txtPassword() { return '#password' }
    get btnLogin() { return '#login-button' }
    get msgLockedUser() { return '[data-test="error"]' }

    async login(username, password) {
        await this.type(this.txtUserName, username)
        await this.type(this.txtPassword, password)
        await this.click(this.btnLogin)
    }

    async validateLockedUserMessage(){
        await this.expectText(this.msgLockedUser, 'Epic sadface: Sorry, this user has been locked out.')
    }
}

module.exports = new LoginPage()
