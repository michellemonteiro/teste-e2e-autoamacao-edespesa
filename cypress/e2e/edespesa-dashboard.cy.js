describe('Testes Dashboard', () => {
  beforeEach(() => {
    cy.visit('http://192.168.0.11:5173/signin')
  })

  it('Deve permitir o login com credenciais válidas', () => {
    cy.get('input[type="email"]').type('michelle@teste.com')
    cy.get('input[type="password"]').type('Padrao01*')
    cy.get('button').contains('Entrar').click()
    cy.contains('h1', 'Dashboard').should('be.visible')
  })

  it('Sistema deverá apresentar gráfico no Dashboard', () => {
    cy.fillMandatoryFieldsAndSubmit()
    cy.contains('h1', 'Dashboard').should('be.visible')
    cy.contains('p', 'Total do ano:').should('be.visible');
  })

  it.only('Navegação entre os anos no Dashboard',() => {
    cy.clock()
    cy.fillMandatoryFieldsAndSubmit()
    cy.contains('h1', 'Dashboard').should('be.visible')
    cy.contains('span','2025').click()
    cy.contains('button','2026').click()
    cy.contains('h3', 'Despesas Anuais - 2026').should('be.visible')
    cy.tick(3000)
  })
})



//   it('Deve permitir a navegação para a seção de Despesas', () => {
//     cy.get('nav').contains('Despesas').click()
//     cy.url().should('include', '/despesas')
//     cy.contains('h1', 'Minhas Despesas').should('be.visible')
//   })
