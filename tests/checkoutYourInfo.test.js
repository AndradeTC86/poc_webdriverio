const BaseTest = require('../utils/baseTest')
const YourCartPage = require('../pages/YourCartPage')
const CheckoutYourInfoPage = require('../pages/CheckoutYourInfoPage')
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage')
const { setCheckout } = require('../commands/commands')
const cliente = require('../fixtures/clientes.json')

describe('Testar feature Checkout Your Information', () => {
    let baseTest
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await setCheckout()        
        await CheckoutYourInfoPage.validatePageTitle()
        await CheckoutYourInfoPage.validatePageUrl()
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Clicar botão cancelar deve retornar ao carrinho e não salva as informações', async () => {        
        await CheckoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        await CheckoutYourInfoPage.clickBtnCancel()
        await YourCartPage.validatePageTitle()
        await YourCartPage.validatePageUrl()
        await YourCartPage.clickBtnCheckout()
        await CheckoutYourInfoPage.validateTxtFirstNameEmpty()
        await CheckoutYourInfoPage.validateTxtLastNameEmpty()
        await CheckoutYourInfoPage.validateTxtZipCodeEmpty()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar preencher os campos de texto e clicar em continuar', async () => {        
        await CheckoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        await CheckoutYourInfoPage.clickBtnContinue()
        await CheckoutOverviewPage.validatePageTitle()
        await CheckoutOverviewPage.validatePageUrl()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar obrigatoriedade dos campos de texto', async () => {        
        await CheckoutYourInfoPage.clickBtnContinue()
        await CheckoutYourInfoPage.validateFirstNameRequiredMessage()
        await CheckoutYourInfoPage.fillTxtFirstName(cliente.firstName)
        await CheckoutYourInfoPage.clickBtnContinue()
        await CheckoutYourInfoPage.validateLastNameRequiredMessage()
        await CheckoutYourInfoPage.fillTxtLastName(cliente.lastName)
        await CheckoutYourInfoPage.clickBtnContinue()
        await CheckoutYourInfoPage.validateZipCodeRequiredMessage()
    })
})
