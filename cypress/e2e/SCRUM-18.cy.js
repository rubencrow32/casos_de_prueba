import user from '../fixtures/user.json'

describe('SCRUM-18 | Comprar carrito exitosamente y visualizar orden de compra', () => {

  it('Debe permitir comprar un libro y visualizar la orden de compra', () => {

    // === PASO 1: Login ===
    cy.visit('https://app.bookdbqa.online/login')

    cy.get('input[formcontrolname="username"]').type(user.name)
    cy.get('input[formcontrolname="password"]').type(user.password)

    // ✅ Forma estable para hacer clic en el botón Login (Angular Material)
    cy.contains('span.mdc-button__label', 'Login')
      .parents('button')
      .click()

    // Verificar que haya salido del login (espera hasta 10s)
    cy.url({ timeout: 10000 }).should('not.include', '/login')
    cy.url().should('include', '/home')
    cy.contains(/Books List/i, { timeout: 10000 }).should('be.visible')
    cy.get('.cart-count').should('contain', '0')

    // === PASO 2: Agregar libro al carrito ===
    cy.contains('button', 'Add to cart', { matchCase: false }).first().click()
    cy.contains(/Item added to cart|One Item added to cart/i, { timeout: 5000 })
      .should('be.visible')
    cy.get('.cart-count').should('contain', '1')

    // === PASO 3: Ir al carrito ===
    cy.get('.cart-icon').click()
    cy.url().should('include', '/cart')
    cy.get('.cart-item').should('have.length', 1)

    // === PASO 4: Ir al checkout ===
    cy.contains('button', 'Checkout', { matchCase: false }).click()
    cy.url().should('include', '/checkout')

    // === PASO 5: Completar formulario ===
    cy.get('input[formcontrolname="name"]').type('Ruben Rodriguez')
    cy.get('input[formcontrolname="address1"]').type('Av. Siempre Viva 742')
    cy.get('input[formcontrolname="address2"]').type('Depto 3B')
    cy.get('input[formcontrolname="pincode"]').type('1234')
    cy.get('input[formcontrolname="state"]').type('Buenos Aires')

    // === PASO 6: Finalizar compra ===
    cy.contains('button', 'Place Order', { matchCase: false }).click()
    cy.url({ timeout: 10000 }).should('include', '/orders')

    // === PASO 7: Visualizar la orden creada ===
    cy.get('.order-item').first().click()
    cy.url().should('include', '/order-details')
    cy.contains('Order Details').should('be.visible')
    cy.contains('Ruben Rodriguez').should('be.visible')
  })
})
