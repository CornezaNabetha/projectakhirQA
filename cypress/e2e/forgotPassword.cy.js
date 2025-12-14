import ForgotPasswordPage from '../pages/ForgotPasswordPage'
import LoginPage from '../pages/LoginPage'

describe('Forgot Password Feature', () => {
  beforeEach(() => {
    LoginPage.visit()
    ForgotPasswordPage.clickForgotPassword()
  })

  it('Reset password with valid username', () => {
    cy.intercept('POST', '**/requestPasswordResetCode').as('reset')
    ForgotPasswordPage.inputUsername('Admin')
    ForgotPasswordPage.clickReset()
    cy.wait('@reset')
  })
})