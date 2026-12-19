const BasePage = require('./BasePage')

class CheckoutOverviewPage extends BasePage {
    get lblTitle() { return '[data-test="title"]' }
    get btnCancel() { return '[data-test="cancel"]' }
    get btnContinue() { return '[data-test="finish"]' }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Overview')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-step-two.html')
    }

    async clickBtnCancel(){
        await this.click(this.btnCancel)
    }

    async clickBtnContinue(){
        await this.click(this.btnContinue)
    }
}

module.exports = new CheckoutOverviewPage()
