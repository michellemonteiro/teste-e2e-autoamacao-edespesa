describe('Testes Dashboard', () => {
  beforeEach(() => {
    cy.visit('https://staging-edespesa.vercel.app/signin')
    cy.login()

  })

  it('Deve permitir o login com credenciais válidas', () => {
    cy.contains('h1', 'Dashboard').should('be.visible')
  })

  it('Sistema deverá apresentar gráfico no Dashboard', () => {

    cy.contains('h1', 'Dashboard').should('be.visible')
    cy.contains('p', 'Total do ano:').should('be.visible');
  })

  it('Navegação entre os anos no Dashboard com verificação condicional e retorno ao ano atual', () => {
    cy.clock()

    cy.contains('h1', 'Dashboard').should('be.visible')

    // Define o ano inicial/atual para facilitar a verificação
    const ANO_ATUAL = '2025' // Assumindo que este é o ano de retorno

    // --- 1. Navega e Verifica o Ano 2026 ---

    cy.contains('span', ANO_ATUAL).click() // Clica no seletor
    cy.contains('button', '2026').click() // Tenta mudar para 2026

    cy.get('body').then(($body) => {
      // Verifica se o cabeçalho 'Despesas Anuais - 2026' existe no DOM
      if ($body.find('h3:contains("Despesas Anuais - 2026")').length > 0) {
        // ✅ CASO IF (Tem dados)
        cy.contains('h3', 'Despesas Anuais - 2026').should('be.visible')
        cy.log('✅ Dados encontrados para 2026. Permaneceu em 2026.')

      } else {
        // ❌ CASO ELSE (Não tem dados)

        // 1. Asserção da mensagem de erro
        cy.contains('p', 'Não há despesas cadastradas para o ano selecionado.')
          .should('be.visible')

        // 2. Asserção do retorno ao ano atual (Nova regra!)
        // Verifica se o ano '2026' não está mais o ano ativo (span)
        // E verifica se o ano atual (2025) voltou a ser exibido ou está ativo.

        // Asserção 2.1: Verifica se o novo ano NÃO está ativo (ex: não está no span principal)
        // Note: O seletor para o ano ativo pode ser 'span' ou 'button' com uma classe específica.
        // Aqui, assumimos que o ano ativo é exibido no elemento 'span'.
        cy.contains('span', '2026').should('not.exist')

        // Asserção 2.2: Verifica se o ano ATUAL está visível novamente no seletor principal
        cy.contains('span', ANO_ATUAL).should('be.visible')

        cy.log(`⚠️ Mensagem de ausência de dados exibida para 2026. Retornou para ${ANO_ATUAL}.`)
      }
    })

    // --- 2. Navega e Verifica o Ano 2024 ---

    // Se voltou para 2025, precisamos clicar em 2025 novamente para reabrir o seletor.
    // Se permaneceu em 2026, clicamos em 2026. Por segurança, vamos clicar no 'span' do ano ativo.

    // O melhor aqui é criar uma função para descobrir qual ano está ativo ou simplesmente clicar 
    // no span visível (que deve ser o ano atual após a falha do 2026).
    cy.get('span').contains(new RegExp(`^(2026|${ANO_ATUAL})$`)).should('be.visible').click()

    cy.contains('button', '2024').click() // Tenta mudar para 2024

    cy.get('body').then(($body) => {
      // Verifica se o cabeçalho 'Despesas Anuais - 2024' existe no DOM
      if ($body.find('h3:contains("Despesas Anuais - 2024")').length > 0) {
        // ✅ CASO IF (Tem dados)
        cy.contains('h3', 'Despesas Anuais - 2024').should('be.visible')
        cy.log('✅ Dados encontrados para 2024. Permaneceu em 2024.')
      } else {
        // ❌ CASO ELSE (Não tem dados)

        // 1. Asserção da mensagem de erro
        cy.contains('p', 'Não há despesas cadastradas para o ano selecionado.').should('be.visible')

        // 2. Asserção do retorno ao ano atual (Nova regra!)
        cy.contains('span', '2024').should('not.exist')
        cy.contains('span', ANO_ATUAL).should('be.visible')

        cy.log(`⚠️ Mensagem de ausência de dados exibida para 2024. Retornou para ${ANO_ATUAL}.`)
      }
    })

    cy.tick(3000)
  })

  it.only('Validar botão para esconder e mostrar menu lateral', () => {

    cy.contains('h1', 'Dashboard').should('be.visible')

    const seletorBotaoToggle = '#root button.lg\\:flex'
    const CLASSE_ATIVA = 'justify-start'
    const SELETOR_H2 = 'h2.mb-4.text-xs.uppercase.flex'
    const TEXTO_MENU = 'Menu'

    // --- 1. Estado Inicial: Menu ATIVO (Expandido) ---
    cy.get(SELETOR_H2).should('have.class', CLASSE_ATIVA).as('menuTitle')
    cy.get('@menuTitle').should('contain.text', TEXTO_MENU)

    // --- 2. Esconder o Menu ---
    cy.get(seletorBotaoToggle).click()

    // Clicar em uma área neutra para remover hover/focus
    cy.contains('h1', 'Dashboard').click()

    // 💡 PASSO CRÍTICO A: Espera que a classe ativa (justify-start) seja removida.
    // Isso é o "wait" implícito mais confiável.
    cy.get('@menuTitle', { timeout: 8000 }).should('not.contain.text', TEXTO_MENU)


    // --- 3. Mostrar o Menu ---
    cy.get(seletorBotaoToggle).click()

    // 💡 PASSO CRÍTICO C: Espera que a classe inativa seja removida.
    cy.get('@menuTitle', { timeout: 8000 }).should('contain.text', TEXTO_MENU)

  })

})






