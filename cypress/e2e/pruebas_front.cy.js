import user from '../fixtures/user.json'
const pageHome = require('../support/page_objects/pageHome')

describe('Pruebas de front-end', () => {

  it('Comprar carrito exitosamente y visualizar orden de compra', () => {

    cy.deleteCartAPI(user.id);
    cy.login(user.name, user.password);
    cy.url().should('include', 'https://app.bookdbqa.online/')
    pageHome.getBookList().contains('Harry Potter and the Chamber of Secrets');
    pageHome.amountCart(0);
    pageHome.addToCartButton().click();
    pageHome.checkToastAddedToCart();
    pageHome.amountCart(1);

    //RESPONSABILIDAD DE LOS ALUMNOS TERMINAR EL CASO
  })

  it.skip('Caso front 2 - responsabilidad de los alumnos', () => {
  })

  it.skip('Caso front 3 - responsabilidad de los alumnos', () => {
  })

})

//it.only sirve para ejecutar solo los test con only
//it.skip sirve para no ejecutar los test con skip