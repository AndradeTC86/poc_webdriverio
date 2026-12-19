const BasePage = require('./BasePage')
const produto = require('../fixtures/produtos.json')

class YourCartPage extends BasePage {
    get lblTitle() { return '[data-test="title"]' }
    get lblItemName() { return '[data-test="inventory-item-name"]' }
    get btnContinueShopping() { return '[data-test="continue-shopping"]' }
    get btnCheckout() { return '[data-test="checkout"]' }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Your Cart')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/cart.html')
    }

    async validateProductName() {
        await this.expectText(this.lblItemName, produto[0].name)
    }

    async validateProductNameNotVisible(){
        await this.expectNotVisible(this.lblItemName)
    }

    async clickBtnContinueShopping(){
        await this.click(this.btnContinueShopping)
    }

    async clickBtnCheckout(){
        await this.click(this.btnCheckout)
    }

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    }

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    }
    
}

module.exports = new YourCartPage()
