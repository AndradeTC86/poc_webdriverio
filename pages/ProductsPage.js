const BasePage = require('./BasePage')
const produto = require('../fixtures/produtos.json')

class ProductsPage extends BasePage {
    get lblTitle() { return '[data-test="title"]' }
    get imgProduct() { return '[data-test="inventory-item-sauce-labs-backpack-img"]' }
    get btnCart() { return '[data-test="shopping-cart-link"]' }
    get bdgShoppingCart() { return '.shopping_cart_badge' }
    get lnkBackToProducts() { return '[data-test="back-to-products"]' }
    get menuOrdenar() { return '[data-test="product-sort-container"]' }
    get btnAddToCart() { return '[data-test="add-to-cart"]' }
    get btnRemoveFromCart() { return '[data-test="remove"]' }
    get lblItemName() { return '.inventory_item_name' }
    get lblItemPrice() { return '.inventory_item_price' }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Products')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/inventory.html')
    }

    getBtnAddToCart(produto){
        return `[data-test="add-to-cart-${produto}"]`
    }

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    }

    async clickBtnAddToCart(){
        await this.click(this.getBtnAddToCart(produto[0].produto))
    }

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async clickBtnAddToCartFromProductPage(){
        await this.click(this.btnAddToCart)
    }

    async clickBtnRemoveFromCartFromProductPage(){
        await this.click(this.btnRemoveFromCart)
    }
    
    async clickBtnAddToCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnAddToCart(produtos.produto))
        }
    }

    async clickBtnRemoveFromCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnRemoveFromCart(produtos.produto))
        }
    }

    async clickBtnGoToCart(){
        await this.click(this.btnCart)
    }

    async clickLinkBackToProducts(){
        await this.click(this.lnkBackToProducts)
    }

    async clickImgProduct(){
        await this.click(this.imgProduct)
    }

    async orderByNameZtoA() {
        const menu = await this.waitForSelector(this.menuOrdenar)
        await menu.selectByAttribute('value', 'za')
    }
    
    async orderByPriceLowToHigh() {
        const menu = await this.waitForSelector(this.menuOrdenar)
        await menu.selectByAttribute('value', 'lohi')
    }
    
    async orderByPriceHighToLow() {
        const menu = await this.waitForSelector(this.menuOrdenar)
        await menu.selectByAttribute('value', 'hilo')        
    }

    async validateBdgShoppingCartNumber(number){
        await this.expectText(this.bdgShoppingCart, String(number))
    }

    async validateBdgShoppingCartNotVisible(){
        await this.expectNotVisible(this.bdgShoppingCart)
    }

    async validateBtnAddToCartFromProductPageVisible(){
        await this.expectVisible(this.btnAddToCart)
    }

    async validateBtnRemoveFromCartFromProductPageVisible(){
        await this.expectVisible(this.btnRemoveFromCart)
    }

    async validateBtnAddToCartVisible(){
        await this.expectVisible(this.getBtnAddToCart(produto[0].produto))
    }

    async validateBtnRemoveFromCartVisible(){
        await this.expectVisible(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async validateResponseTime(){    
        const startTime = Date.now()
        // fetch executado dentro da página (contexto do navegador), como o page.evaluate do Puppeteer
        const response = await browser.execute(async () => {
            const response = await fetch(
                'https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN',
                {
                    method: 'POST',
                }
            )
            return response.status
        })
        const endTime = Date.now()    
        const responseDuration = endTime - startTime
        expect(responseDuration).toBeGreaterThan(400)
    }
    
    async validateWrongImage(){
        const img = await this.waitForSelector(this.imgProduct)
        const imgSrc = await img.getAttribute('src')
        // o nome do arquivo tem hash de build, que muda a cada deploy do site
        expect(imgSrc).toContain('sl-404')
    }

    async validateLargeImage(){
        const imgElement = await this.waitForSelector(this.imgProduct)
        const boundingBox = await browser.execute(el => {
            const rect = el.getBoundingClientRect()
            return { width: rect.width, height: rect.height }
        }, imgElement)
        const width = Math.round(boundingBox.width)
        const height = Math.round(boundingBox.height)
        expect(width).toBe(262)
        expect(height).toBe(238) 
    }

    // Lê o textContent de todos os elementos do seletor (equivalente ao $$eval do Puppeteer)
    async getAllTexts(selector) {
        return await browser.execute(
            sel => Array.from(document.querySelectorAll(sel)).map(el => el.textContent),
            selector
        )
    }

    async validateSortedProductsAtoZ() {
        await this.waitForSelector(this.lblItemName)
        const items = await this.getAllTexts(this.lblItemName);
        const sortedItems = [...items].sort();
        expect(items).toEqual(sortedItems);
      }
    
      async validateSortedProductsZtoA() {
        await this.waitForSelector(this.lblItemName)
        const items = await this.getAllTexts(this.lblItemName);
        const sortedItems = [...items].sort().reverse();
        expect(items).toEqual(sortedItems);
      }
    
      async validateSortedProductsLowToHigh() {
        await this.waitForSelector(this.lblItemPrice)
        const items = (await this.getAllTexts(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => a - b);
        expect(items).toEqual(sortedPrices);
      }
    
      async validateSortedProductsHighToLow() {
        await this.waitForSelector(this.lblItemPrice)
        const items = (await this.getAllTexts(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => b - a);
        expect(items).toEqual(sortedPrices);
      }
}

module.exports = new ProductsPage()
