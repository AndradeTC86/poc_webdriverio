const BasePage = require('./BasePage')

class CheckoutYourInfoPage extends BasePage {
    get lblTitle() { return '[data-test="title"]' }
    get btnCancel() { return '[data-test="cancel"]' }
    get btnContinue() { return '[data-test="continue"]' }
    get txtFirstName() { return '[data-test="firstName"]' }
    get txtLastName() { return '[data-test="lastName"]' }
    get txtZipCode() { return '[data-test="postalCode"]' }
    get msgError() { return '.error-message-container' }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Your Information')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-step-one.html')
    }

    async clickBtnCancel(){
        await this.click(this.btnCancel)
    }

    async clickBtnContinue(){
        await this.click(this.btnContinue)
    }

    async validateTxtFirstNameEmpty(){
        expect(await this.getValue(this.txtFirstName)).toBe('')
    }

    async validateTxtLastNameEmpty(){
        expect(await this.getValue(this.txtLastName)).toBe('')
    }

    async validateTxtZipCodeEmpty(){
        expect(await this.getValue(this.txtZipCode)).toBe('')
    }

    async fillTextFields(firstName, lastName, zipCode){
        await this.type(this.txtFirstName, firstName)
        await this.type(this.txtLastName, lastName)
        await this.type(this.txtZipCode, zipCode)
        expect(await this.getValue(this.txtFirstName)).toBe(firstName)
        expect(await this.getValue(this.txtLastName)).toBe(lastName)
        expect(await this.getValue(this.txtZipCode)).toBe(zipCode)
    }

    async fillTxtFirstName(firstName){
        await this.type(this.txtFirstName, firstName)
    }

    async fillTxtLastName(lastName){
        await this.type(this.txtLastName, lastName)
    }

    async validateFirstNameRequiredMessage(){
        await this.expectText(this.msgError, 'Error: First Name is required')
    }

    async validateLastNameRequiredMessage(){
        await this.expectText(this.msgError, 'Error: Last Name is required')
    }

    async validateZipCodeRequiredMessage(){
        await this.expectText(this.msgError, 'Error: Postal Code is required')
    }
}

module.exports = new CheckoutYourInfoPage()
