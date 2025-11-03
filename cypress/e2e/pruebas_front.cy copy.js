describe('Pruebas de front', () => {
  it('Comprar carrito exitosamente y visualizar orden de compra', () => {
    
    //paso 1
    cy.visit('https://app.bookdbqa.online/login')

    cy.get('input[formcontrolname="username"]').type('Rubencrow')

    cy.get('input[formcontrolname="password"]').type('Test1234')

    cy.get('app-login button').contains('Login').click

    cy.wait(5000)

    cy.url().should('include','https://app.bookdbqa.online/')


  })
  
  
})

describe('Pruebas de front-end', () => {

  it('Comprar carrito exitosamente y visualizar orden de compra', () => {

    //Precondicion para eliminar todos los libros del carrito
    cy.request({
      method: 'DELETE',
      url: 'https://app.bookdbqa.online/api/shoppingcart/5',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        authorization: ''
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
    })

    //Accion Paso 1
    cy.visit('https://app.bookdbqa.online/login')
    cy.get('input[formcontrolname="username"]').should('be.visible').type('rubencrow');
    cy.get('input[formcontrolname="password"]').should('be.visible').type('Test1234');
    cy.get('app-login button').contains('Login').click();

    //Resultado esperado Paso 1
    cy.url().should('include', 'https://app.bookdbqa.online/')
    //selecciono por clase y reemplazo los espacios por puntos
    cy.get('.d-flex.justify-content-start.card-deck-container.mb-4').contains('Harry Potter and the Chamber of Secrets');
    //selecciono por id
    cy.get('#mat-badge-content-0').contains('0').should('be.visible'); 

    //Accion Paso 2
    cy.get('button').contains('Add to Cart').click();

    //Resultado esperado Paso 2
    cy.contains('One Item added to cart').should('be.visible');
    cy.get('#mat-badge-content-0').contains('1').should('be.visible'); 

    //RESPONSABILIDAD DE LOS ALUMNOS TERMINAR EL CASO
  })

  it.skip('Caso front 2 - responsabilidad de los alumnos', () => {
  })

  it.skip('Caso front 3 - responsabilidad de los alumnos', () => {
  })

})

//it.only sirve para ejecutar solo los test con only
//it.skip sirve para no ejecutar los test con skip