const config = require('./utils/config')

// Modo headed por padrão; headless quando HEADLESS=true (como no poc_puppeteer)
const chromeArgs = [
    '--disable-gpu',
    '--window-size=1280,800',
    '--disable-features=PasswordLeakDetection,PasswordManagerOnboarding',
    '--password-store=basic',
]
if (process.env.HEADLESS === 'true') {
    chromeArgs.push('--headless=new')
}

exports.config = {    
    runner: 'local',    
    specs: [
        './tests/**/*.test.js'
    ],
    maxInstances: 1,
    capabilities: [{        
        browserName: 'chrome',
        'goog:chromeOptions':{
            args: chromeArgs,
            // desativa o gerenciador de senhas do Chrome: o pop-up dele toma o foco após o login
            // e cliques/digitação deixam de chegar à página
            prefs: {
                credentials_enable_service: false,
                'profile.password_manager_enabled': false,
                'profile.password_manager_leak_detection': false,
            }
        }
    }],    
    logLevel: 'info',    
    bail: 0,
    baseUrl: config.baseURL,
    waitforTimeout: 10000,    
    connectionRetryTimeout: 120000,    
    connectionRetryCount: 3,
    framework: 'jasmine',
    reporters: ['spec'],
    jasmineOpts: {
        defaultTimeoutInterval: 60000,
        expectationResultHandler: function(passed, assertion) {
        }
    },
}
