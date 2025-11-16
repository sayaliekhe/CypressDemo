describe('Cypress Assertion Suite',()=>{
    it('Cypress Assertion Test',()=>{
        cy.get('textarea[type="Search]').then((element)=>{
            cy.log("Text from search box",+element.text());
        })
    })
})

type^="Sub"
button[type$="mit"]
button[type*="bmi"]