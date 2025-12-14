import LoginPage from '../pages/LoginPage'

describe('Login Feature', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/dashboard/**').as('dashboard')
    LoginPage.visit()
  })

  it('Login with valid credentials', () => {
    cy.fixture('user').then(user => {
      LoginPage.inputUsername(user.username)
      LoginPage.inputPassword(user.password)
      LoginPage.clickLogin()
    })
    cy.wait('@dashboard')
    cy.url().should('include', '/dashboard')
  })
})