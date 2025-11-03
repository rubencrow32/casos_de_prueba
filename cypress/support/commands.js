const pageLogin = require('../support/page_objects/pageLogin')
const pageHome = require('../support/page_objects/pageHome') // Agrega esta línea

// Tus commands existentes...
Cypress.Commands.add('login', (name, password) => {
    cy.visit('https://app.bookdbqa.online/login')
    pageLogin.typeUserName(name);
    pageLogin.typePassword(password);
    pageLogin.loginButton().click();
})

// Agrega commands para pageHome
Cypress.Commands.add('getBookList', () => {
    return pageHome.getBookList();
});

Cypress.Commands.add('verifyCartAmount', (amount) => {
    pageHome.amountCart(amount);
});

Cypress.Commands.add('clickAddToCart', () => {
    pageHome.addToCartButton().click();
});

Cypress.Commands.add('verifyToastAdded', () => {
    pageHome.checkToastAddedToCart();
});