// cypress/pages/LoginPage.js
class LoginPage {
  elements = {
    username: () => cy.get('[data-test="username"]'),
    password: () => cy.get('[data-test="password"]'),
    loginBtn: () => cy.get('[data-test="login-button"]'),
  }

  visit() {
    cy.visit('/');
  }

  login(username, password) {
    this.elements.username().type(username);
    this.elements.password().type(password, { log: false });
    this.elements.loginBtn().click();
  }
}

export default new LoginPage();
