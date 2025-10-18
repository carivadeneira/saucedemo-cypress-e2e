// cypress/pages/InventoryPage.js
class InventoryPage {
  elements = {
    title: () => cy.get('.title'),
    addBackpack: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
    addBikeLight: () => cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]'),
    cartBadge: () => cy.get('.shopping_cart_badge'),
    cartLink: () => cy.get('[data-test="shopping-cart-link"]'),
  }

  assertLoaded() {
    cy.url().should('include', '/inventory.html');
    this.elements.title().should('contain.text', 'Products');
  }

  addTwoProducts() {
    this.elements.addBackpack().click();
    this.elements.addBikeLight().click();
    this.elements.cartBadge().should('have.text', '2');
  }

  goToCart() {
    this.elements.cartLink().click();
  }
}

export default new InventoryPage();
