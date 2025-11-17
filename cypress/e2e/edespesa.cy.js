const { beforeEach } = require("mocha")

describe('Testes E2E - Platafomra eDespesa', () => {
  beforeEach(() => {
    cy.visit('http://192.168.0.11:5173/')
  })

  it('Deve permitir o login com credenciais válidas', () => {
    cy.get('input[name="email"]').type('michelle@teste.com')
    cy.get('input[type="password"]').type('Padrao01*')
    cy.get('button[class="Entrar"]').click()
    cy.url().should('include', '/dashboard')
  })
})
