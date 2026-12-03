describe('Sign up, sign in and sign out', () => {
  const email = `cypress.${Date.now()}@test.com`
  const password = 'password123'

  it('shows validation messages on an empty Sign Up form', () => {
    cy.visit('/signup')
    cy.contains('button', 'Submit').click()
    cy.contains('Name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Password is required').should('be.visible')
    cy.screenshot('02-signup-validation')
  })

  it('signs up a new user', () => {
    cy.signUp('Cypress User', email, password)
    cy.screenshot('03-signup-success')
  })

  it('signs in as that user and signs out', () => {
    cy.signIn(email, password)
    cy.get('nav').contains('Cypress User').should('be.visible')
    cy.get('nav').contains('User').should('be.visible')
    cy.screenshot('04-user-signed-in')
    cy.signOut()
  })

  it('shows an error for a wrong password', () => {
    cy.visit('/signin')
    cy.get('#email').type(email)
    cy.get('#password').type('wrong-password')
    cy.contains('button', 'Submit').click()
    cy.contains("Email and password don't match.").should('be.visible')
  })
})
