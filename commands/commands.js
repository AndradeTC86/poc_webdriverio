const LoginPage = require('../pages/LoginPage')
const ProductsPage = require('../pages/ProductsPage')
const YourCartPage = require('../pages/YourCartPage')
const CheckoutYourInfoPage = require('../pages/CheckoutYourInfoPage')
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage')
const login = require('../fixtures/login.json')
const cliente = require('../fixtures/clientes.json')

async function autoLogin(){
    await LoginPage.navigate('/')
    await LoginPage.login(login.standard, login.password)
}

async function setCart(){
    await autoLogin()
    await ProductsPage.clickBtnAddToCart()
    await ProductsPage.clickBtnGoToCart()    
}

async function setCheckout(){
    await setCart()
    await YourCartPage.clickBtnCheckout()
}

async function setCheckoutOverview(){
    await setCheckout()
    await CheckoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await CheckoutYourInfoPage.clickBtnContinue()    
}

async function setCheckoutComplete(){
    await setCheckoutOverview()
    await CheckoutOverviewPage.clickBtnContinue()    
}

module.exports = { 
    autoLogin,
    setCart,
    setCheckout,
    setCheckoutOverview,
    setCheckoutComplete
 }
