const { autoLogin } = require('../commands/commands')
const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../pages/ProductsPage')
const YourCartPage = require('../pages/YourCartPage')

describe('Testar feature lista de produtos', () => {
    let baseTest
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        await autoLogin()        
        await ProductsPage.validatePageTitle()
        await ProductsPage.validatePageUrl()
    })

    afterEach(async () => {
        await baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Inserir produto no carrinho e validar que foi gravado corretamente no carrinho', async () => {
        await ProductsPage.clickBtnAddToCart()
        await ProductsPage.validateBdgShoppingCartNumber('1')
        await ProductsPage.clickBtnGoToCart()
        await YourCartPage.validateProductName()
    })

    //Esse teste está passando na maior parte das vezes, mas é importante entender o que faz ele retornar erro
    it('Remover produto do carrinho pela página de produtos', async () => {
        await ProductsPage.clickBtnAddToCart()
        await ProductsPage.validateBdgShoppingCartNumber('1')
        await ProductsPage.validateBtnRemoveFromCartVisible()
        await ProductsPage.clickBtnRemoveFromCart()
        await ProductsPage.validateBdgShoppingCartNotVisible()
        await ProductsPage.validateBtnAddToCartVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Adicionar produto no carrinho pela página do produto e verificar que gravou corretamente no carrinho', async () => {
        await ProductsPage.clickImgProduct()
        await ProductsPage.clickBtnAddToCartFromProductPage()
        await ProductsPage.validateBdgShoppingCartNumber('1')
        await ProductsPage.clickBtnGoToCart()
        await YourCartPage.validateProductName()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Remover produto do carrinho pela página do produto e voltar a página de produtos', async () => {
        await ProductsPage.clickBtnAddToCart()
        await ProductsPage.validateBdgShoppingCartNumber('1')
        await ProductsPage.clickImgProduct()
        await ProductsPage.validateBtnRemoveFromCartFromProductPageVisible()
        await ProductsPage.clickBtnRemoveFromCartFromProductPage()
        await ProductsPage.validateBdgShoppingCartNotVisible()
        await ProductsPage.validateBtnAddToCartFromProductPageVisible()
        await ProductsPage.clickLinkBackToProducts()
        await ProductsPage.validatePageTitle()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar adicionar e remover todos os produtos no carrinho', async () => {
        await ProductsPage.clickBtnAddToCartAllProducts()
        await ProductsPage.validateBdgShoppingCartNumber('6')
        await ProductsPage.clickBtnRemoveFromCartAllProducts()
        await ProductsPage.validateBdgShoppingCartNotVisible()
    })

    it('Validar ordenação padrão em ordem alfabética crescente', async () => {
        await ProductsPage.validateSortedProductsAtoZ()
    })

    it('Ordenar produtos em ordem alfabética decrescente', async () => {
        await ProductsPage.orderByNameZtoA()
        await ProductsPage.validateSortedProductsZtoA()
    })

    it('Ordenar produtos em preço do menor para o maior', async () => {
        await ProductsPage.orderByPriceLowToHigh()
        await ProductsPage.validateSortedProductsLowToHigh()
    })

    it('Ordenar produtos em preço do maior para o menor', async () => {
        await ProductsPage.orderByPriceHighToLow()
        await ProductsPage.validateSortedProductsHighToLow()
    })

})
