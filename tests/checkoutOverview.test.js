const BaseTest = require('../utils/baseTest')
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage')
const ProductsPage = require('../pages/ProductsPage')
const CheckoutCompletePage = require('../pages/CheckoutCompletePage')
const { setCheckoutOverview } = require('../commands/commands')

describe('Testar feature Checkout Overview', () => {
    let baseTest
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await setCheckoutOverview()        
        await CheckoutOverviewPage.validatePageTitle()
        await CheckoutOverviewPage.validatePageUrl()
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Botão cancelar deve voltar para a página de produtos', async () => {
        await CheckoutOverviewPage.clickBtnCancel()
        await ProductsPage.validatePageTitle()
        await ProductsPage.validatePageUrl()        
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Botão continuar deve finalizar o pedido', async () => {        
        await CheckoutOverviewPage.clickBtnContinue()
        await CheckoutCompletePage.validatePageTitle()
        await CheckoutCompletePage.validatePageUrl()
        await CheckoutCompletePage.validateHeaderMessage()
        await CheckoutCompletePage.validateOrderMessage()
    })
})
