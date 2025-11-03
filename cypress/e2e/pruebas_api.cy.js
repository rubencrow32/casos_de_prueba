describe('Pruebas de APIs', () => {

    it('API | Error al comprar carrito sin token', () => {
        cy.checkOutAPI();
    })

    it.skip('Caso api 1 - responsabilidad de los alumnos', () => {
        //les dejo la estructura para el request
        cy.request({
            //aca adentro va nuestro request
        }).then((response) => {
            expect(response.status).to.eq('codigo de estado')
        })
    })

    it.skip('Caso api 2 - responsabilidad de los alumnos', () => {
    })




});