
describe('Record and play test suite',()=>{
  it('Test1',()=>{
    
    cy.visit("https://practice.expandtesting.com/");
    cy.log("Navigated to URL");
    cy.get('span[id="bookstore"]').click();
    cy.get('input[id="search-input"]').type("Agile Testing");
    cy.get('button[id="search-btn"]').click();

  })

    it('Test2',()=>{
    
    cy.visit("https://practice.expandtesting.com/");
    cy.log("Navigated to URL");
    cy.get('span[id="bookstore"]').click();
    cy.get('input[id="search-input"]').type("Agile Testing");
    cy.get('button[id="search-btn"]').click();
  })

})