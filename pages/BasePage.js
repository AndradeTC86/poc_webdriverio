const config = require('../utils/config')

// Tempo máximo de espera por elementos, textos e URLs (ms)
const DEFAULT_TIMEOUT = 10000

class BasePage {
    async navigate(path = '/') {
        await browser.url(`${config.baseURL}${path}`)
    }

    // Alias no estilo do WebdriverIO (open(path) -> browser.url(path))
    async open(path = '/') {
        await this.navigate(path)
    }

    async getCurrentUrl(){
        return await browser.getUrl()
    }

    async waitForSelector(selector, options = {}) {
        const element = await $(selector)
        await element.waitForDisplayed({ timeout: DEFAULT_TIMEOUT, ...options })
        if (!options.reverse) {
            // como o { visible: true } do Puppeteer: além de exibido, o elemento precisa ter
            // bounding box não vazio (ex.: imagem ainda sem dimensões enquanto carrega)
            await browser.waitUntil(async () => {
                const { width, height } = await element.getSize()
                return width > 0 && height > 0
            }, { timeout: DEFAULT_TIMEOUT, timeoutMsg: `element ("${selector}") still has an empty bounding box after ${DEFAULT_TIMEOUT}ms` })
        }
        return element
    }

    async click(selector) {
        const element = await this.waitForSelector(selector)
        await element.click()
    }

    // addValue digita sem limpar o campo, como o page.type do Puppeteer
    async type(selector, text) {
        const element = await this.waitForSelector(selector)
        await element.addValue(text)
    }

    // textContent (e não o texto visível do getText do WebdriverIO), como no original
    async getText(selector) {
        const element = await this.waitForSelector(selector)
        return await element.getProperty('textContent')
    }

    async getValue(selector) {
        const element = await this.waitForSelector(selector)
        return await element.getProperty('value')
    }

    // Aguarda o texto do elemento ficar igual ao esperado (útil quando o mesmo
    // seletor existe em várias páginas, como o título) e então faz a asserção.
    async expectText(selector, expected) {
        try {
            await browser.waitUntil(
                async () => (await browser.execute(
                    sel => document.querySelector(sel)?.textContent ?? null,
                    selector
                )) === expected,
                { timeout: DEFAULT_TIMEOUT }
            )
        } catch (e) {
            // segue para a asserção, que mostra o valor recebido
        }
        expect(await this.getText(selector)).toBe(expected)
    }

    async expectUrl(expected) {
        try {
            await browser.waitUntil(
                async () => (await browser.getUrl()) === expected,
                { timeout: DEFAULT_TIMEOUT }
            )
        } catch (e) {
            // segue para a asserção, que mostra o valor recebido
        }
        expect(await this.getCurrentUrl()).toBe(expected)
    }

    async expectVisible(selector) {
        let visible = true
        try {
            await this.waitForSelector(selector)
        } catch (e) {
            visible = false
        }
        expect(visible).toBeTruthy()
    }

    async expectNotVisible(selector) {
        let hidden = true
        try {
            // reverse: aguarda o elemento ficar oculto ou deixar de existir no DOM
            await this.waitForSelector(selector, { reverse: true })
        } catch (e) {
            hidden = false
        }
        expect(hidden).toBeTruthy()
    }
}

module.exports = BasePage
