// Custom commands used by the end-to-end tests

// The admin account that the server creates (see config/config.js)
const ADMIN_EMAIL = 'admin@portfolio.com'
const ADMIN_PASSWORD = 'admin123'

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      signUp(name: string, email: string, password: string): Chainable<void>
      signIn(email: string, password: string): Chainable<void>
      signInAsAdmin(): Chainable<void>
      signOut(): Chainable<void>
    }
  }
}

Cypress.Commands.add('signUp', (name: string, email: string, password: string) => {
  cy.visit('/signup')
  cy.get('#name').type(name)
  cy.get('#email').type(email)
  cy.get('#password').type(password)
  cy.contains('button', 'Submit').click()
  cy.location('pathname').should('eq', '/signin')
  cy.contains('New account created').should('be.visible')
})

Cypress.Commands.add('signIn', (email: string, password: string) => {
  cy.visit('/signin')
  cy.get('#email').type(email)
  cy.get('#password').type(password, { log: false })
  cy.contains('button', 'Submit').click()
  cy.location('pathname').should('eq', '/')
  cy.contains('button', 'Sign Out').should('be.visible')
})

Cypress.Commands.add('signInAsAdmin', () => {
  cy.signIn(ADMIN_EMAIL, ADMIN_PASSWORD)
})

Cypress.Commands.add('signOut', () => {
  cy.contains('button', 'Sign Out').click()
  cy.contains('a', 'Sign In').should('be.visible')
})

export {}
