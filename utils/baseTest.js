const os = require('os')
const path = require('path')
const fs = require('fs')

// No WebdriverIO a sessão do navegador é criada pelo runner uma vez por arquivo de spec.
// Para manter o comportamento do poc_puppeteer (navegador novo a cada teste), o teardown
// encerra o navegador atual e abre um novo (browser.reloadSession), de modo que cada
// teste começa com um navegador limpo.
//
// Atenção: no Windows o WebdriverIO fixa um único --user-data-dir por worker, que seria
// reaproveitado pelo reloadSession (o carrinho salvo no localStorage passaria de um teste
// para o outro). Por isso cada nova sessão recebe um perfil temporário próprio.
class BaseTest {
    async setup() {
        // a sessão já está aberta e limpa: criada pelo runner (1º teste) ou pelo teardown anterior
    }

    async teardown() {
        const capabilities = JSON.parse(JSON.stringify(browser.requestedCapabilities))
        const chromeOptions = capabilities['goog:chromeOptions'] = capabilities['goog:chromeOptions'] || {}
        const args = chromeOptions.args || []
        const oldUserDataDir = (args.find(arg => arg.startsWith('--user-data-dir=')) || '').replace('--user-data-dir=', '')
        const newUserDataDir = path.join(os.tmpdir(), `wdio-chrome-${process.env.WDIO_WORKER_ID}-${Date.now()}`)
        chromeOptions.args = [...args.filter(arg => !arg.startsWith('--user-data-dir=')), `--user-data-dir=${newUserDataDir}`]

        await browser.reloadSession(capabilities)

        // remove o perfil temporário do navegador que foi fechado
        if (oldUserDataDir) {
            try {
                fs.rmSync(oldUserDataDir, { recursive: true, force: true, maxRetries: 3 })
            } catch (e) {
                // perfil ainda em uso/bloqueado: ignora
            }
        }
    }
}

module.exports = BaseTest
