describe('User and admin roles', () => {
  const stamp = Date.now()
  const userEmail = `cypress.reader.${stamp}@test.com`
  const projectTitle = `Cypress Project ${stamp}`
  const qualificationTitle = `Cypress Qualification ${stamp}`

  function fillEntryForm(title: string, description: string) {
    cy.get('[role=dialog]').within(() => {
      cy.get('#title').type(title)
      cy.get('#firstname').type('Michael')
      cy.get('#lastname').type('Kendrick')
      cy.get('#email').type('michael@example.com')
      cy.get('#completion').type('2026-04-30')
      cy.get('#description').type(description)
    })
  }

  it('a normal user can only view projects and qualifications', () => {
    cy.signUp('Cypress Reader', userEmail, 'password123')
    cy.signIn(userEmail, 'password123')

    cy.get('nav').contains('a', 'Projects').click()
    cy.contains('READ ONLY').should('be.visible')
    cy.contains('button', 'Add Project').should('not.exist')
    cy.contains('button', 'Edit').should('not.exist')

    cy.get('nav').contains('a', 'Education').click()
    cy.contains('READ ONLY').should('be.visible')
    cy.contains('button', 'Add Qualification').should('not.exist')
    cy.screenshot('05-user-read-only')
  })

  it('the admin can add, edit and delete a project', () => {
    cy.signInAsAdmin()
    cy.get('nav').contains('a', 'Projects').click()

    cy.contains('button', '+ Add Project').click()
    fillEntryForm(projectTitle, 'Added by Cypress')
    cy.get('[role=dialog]').contains('button', 'Add Project').click()
    cy.contains('Project added.').should('be.visible')
    cy.contains('.MuiCard-root', projectTitle).should('be.visible')
    cy.screenshot('06-admin-project-added')

    cy.contains('.MuiCard-root', projectTitle).contains('button', 'Edit').click()
    cy.get('[role=dialog]').find('#description').clear().type('Edited by Cypress')
    cy.get('[role=dialog]').contains('button', 'Save Changes').click()
    cy.contains('Project updated.').should('be.visible')
    cy.contains('.MuiCard-root', projectTitle).should('contain', 'Edited by Cypress')

    cy.contains('.MuiCard-root', projectTitle).contains('button', 'Delete').click()
    cy.get('[role=dialog]').contains('button', 'Delete').click()
    cy.contains('Project deleted.').should('be.visible')
    cy.contains('.MuiCard-root', projectTitle).should('not.exist')
  })

  it('the admin can add, edit and delete a qualification', () => {
    cy.signInAsAdmin()
    cy.get('nav').contains('a', 'Education').click()

    cy.contains('button', '+ Add Qualification').click()
    fillEntryForm(qualificationTitle, 'Added by Cypress')
    cy.get('[role=dialog]').contains('button', 'Add Qualification').click()
    cy.contains('Qualification added.').should('be.visible')
    cy.screenshot('07-admin-qualification-added')

    cy.contains('.MuiCard-root', qualificationTitle).contains('button', 'Edit').click()
    cy.get('[role=dialog]').find('#description').clear().type('Edited by Cypress')
    cy.get('[role=dialog]').contains('button', 'Save Changes').click()
    cy.contains('Qualification updated.').should('be.visible')

    cy.contains('.MuiCard-root', qualificationTitle).contains('button', 'Delete').click()
    cy.get('[role=dialog]').contains('button', 'Delete').click()
    cy.contains('.MuiCard-root', qualificationTitle).should('not.exist')
  })
})
