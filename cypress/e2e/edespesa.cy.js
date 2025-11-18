describe('Testes E2E - Platafomra eDespesa', () => {
  beforeEach(() => {
    cy.visit('http://192.168.0.11:5173/signin')
  })

  it('Deve permitir o login com credenciais válidas', () => {
    cy.get('input[type="email"]').type('michelle@teste.com')
    cy.get('input[type="password"]').type('Padrao01*')
    cy.get('button').contains('Entrar').click()
    cy.contains('h1', 'Dashboard').should('be.visible')
  })
})

