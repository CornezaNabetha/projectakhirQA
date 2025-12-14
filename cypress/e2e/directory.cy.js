import LoginPage from '../pages/LoginPage'
import DirectoryPage from '../pages/DirectoryPage'

describe('Directory Feature', () => {
  beforeEach(() => {
    cy.fixture('user').then(user => {
      LoginPage.visit()
      LoginPage.inputUsername(user.username)
      LoginPage.inputPassword(user.password)
      LoginPage.clickLogin()
    })
  })

  it('Open Directory', () => {
    cy.intercept('GET', '**/directory/**').as('directory')
    DirectoryPage.clickDirectoryMenu()
    cy.wait('@directory')
  })
})