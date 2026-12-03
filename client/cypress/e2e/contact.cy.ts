describe('Contact form', () => {
  const lastname = `Cypress${Date.now()}`

  it('shows validation messages when sent empty', () => {
    cy.visit('/contact')
    cy.contains('button', 'Send Message').click()
    cy.contains('First name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Message is required').should('be.visible')
  })

  it('a visitor can send a message', () => {
    cy.visit('/contact')
    cy.get('#firstname').type('Jane')
    cy.get('#lastname').type(lastname)
    cy.get('#contactNumber').type('(416) 555-0199')
    cy.get('#email').type('jane@example.com')
    cy.get('#message').type('Hi Michael, this message was sent by Cypress.')
    cy.contains('button', 'Send Message').click()
    cy.contains('Message sent!').should('be.visible')
    cy.screenshot('08-contact-sent')
  })

  it('only the admin sees the message, and can delete it', () => {
    cy.visit('/contact')
    cy.contains('Contact Messages').should('not.exist')

    cy.signInAsAdmin()
    cy.get('nav').contains('a', 'Contact').click()
    cy.contains('Contact Messages').scrollIntoView().should('be.visible')
    cy.contains('.MuiCard-root', lastname).should('be.visible')
    cy.screenshot('09-admin-inbox')

    cy.contains('.MuiCard-root', lastname).contains('button', 'Delete').click()
    cy.get('[role=dialog]').contains('button', 'Delete').click()
    cy.contains('Message deleted.').should('be.visible')
    cy.contains('.MuiCard-root', lastname).should('not.exist')
  })
})
