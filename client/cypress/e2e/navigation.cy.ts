describe('Navigation', () => {
  it('loads the home page', () => {
    cy.visit('/')
    cy.contains('h1', 'BUILDING').should('be.visible')
    cy.screenshot('01-home')
  })

  it('opens every page from the navbar', () => {
    const pages = [
      { link: 'About', path: '/about', heading: 'ABOUT ME' },
      { link: 'Projects', path: '/projects', heading: 'MY PROJECTS' },
      { link: 'Education', path: '/education', heading: 'EDUCATION' },
      { link: 'Services', path: '/services', heading: 'SERVICES' },
      { link: 'Contact', path: '/contact', heading: 'CONTACT' },
      { link: 'Home', path: '/', heading: 'BUILDING' },
    ]

    cy.visit('/')
    pages.forEach(({ link, path, heading }) => {
      cy.get('nav').contains('a', link).click()
      cy.location('pathname').should('eq', path)
      cy.contains('h1', heading).should('be.visible')
    })
  })

  it('backend API responds', () => {
    cy.request('/api').its('body.message').should('eq', 'Welcome to My Portfolio application.')
    cy.request('/api/projects').its('status').should('eq', 200)
  })
})
