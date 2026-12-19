const BaseTest = require('../utils/baseTest')
const LoginPage = require('../pages/LoginPage')
const ProductsPage = require('../pages/ProductsPage')
const login = require('../fixtures/login.json')

describe('Testar feature login', () => {
    let baseTest

    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await LoginPage.navigate('/')
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    it('Realizar login com usuário standard', async () => {
        await LoginPage.login(login.standard, login.password)        
        await ProductsPage.validatePageTitle()
        await ProductsPage.validatePageUrl()
    })

    it('Realizar login com usuário bloqueado', async () => {
        await LoginPage.login(login.locked, login.password)
        await LoginPage.validateLockedUserMessage()
    })    

    it('Realizar login com usuário com problema', async () => {        
        await LoginPage.login(login.problem, login.password)
        await ProductsPage.validateWrongImage()
    })

    it('Realizar login com usuário com erros de performance', async () => {
        await LoginPage.login(login.performance, login.password)
        await ProductsPage.validateResponseTime()    
    }, 10000)

    it('Realizar login com usuário com erro de layout', async () => {        
        await LoginPage.login(login.visual, login.password)
        await ProductsPage.validateLargeImage()
    })
})
