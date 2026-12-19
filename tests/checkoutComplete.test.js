const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../pages/ProductsPage')
const CheckoutCompletePage = require('../pages/CheckoutCompletePage')
const { setCheckoutComplete } = require('../commands/commands')

describe('Testar feature Checkout Complete', () => {
    let baseTest
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await setCheckoutComplete()        
        await CheckoutCompletePage.validatePageTitle()
        await CheckoutCompletePage.validatePageUrl()
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Clicar no botão voltar para home deve voltar a página de produtos', async () => {
        await CheckoutCompletePage.clickBtnBackToHome()
        await ProductsPage.validatePageTitle()
        await ProductsPage.validatePageUrl()        
    })
})
