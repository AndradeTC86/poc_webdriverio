const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../pages/ProductsPage')
const YourCartPage = require('../pages/YourCartPage')
const CheckoutYourInfoPage = require('../pages/CheckoutYourInfoPage')
const { setCart } = require('../commands/commands')

describe('Testar feature Your Cart', () => {
    let baseTest
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await setCart()        
        await YourCartPage.validatePageTitle()
        await YourCartPage.validatePageUrl()
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão continuar comprando', async () => {
        await YourCartPage.clickBtnContinueShopping()
        await ProductsPage.validatePageTitle()
        
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão remover produto', async () => {
        await YourCartPage.clickBtnRemoveFromCart()
        await YourCartPage.validateProductNameNotVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão checkout', async () => {
        await YourCartPage.clickBtnCheckout()
        await CheckoutYourInfoPage.validatePageTitle()
    })
})
