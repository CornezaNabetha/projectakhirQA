class LoginPage {
  visit() {
    cy.visit('/web/index.php/auth/login')
  }
  inputUsername(username) {
    cy.get('input[name="username"]').type(username)
  }
  inputPassword(password) {
    cy.get('input[name="password"]').type(password)
  }
  clickLogin() {
    cy.get('button[type="submit"]').click()
  }
}
export default new LoginPage()