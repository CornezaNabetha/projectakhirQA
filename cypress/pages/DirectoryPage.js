class DirectoryPage {
  clickDirectoryMenu() {
    cy.contains('Directory').click()
  }
}
export default new DirectoryPage()