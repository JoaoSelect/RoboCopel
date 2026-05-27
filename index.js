const { Builder, By, Key, until } = require('selenium-webdriver');

async function executarAutomacao() {
    // Inicializa o navegador Chrome
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // 1. Navegar até o site desejado
        await driver.get('https://www.copel.com/avaweb/paginaLogin/login.jsf');

        // 2. Localizar o campo de usuário/email e preencher
        // Substitua 'input-usuario' pelo ID, Name ou Seletor correto do site
        await driver.findElement(By.id('formulario:numDoc')).sendKeys('joao');

        // 3. Localizar o campo de senha e preencher
        // Substitua 'input-senha' pelo ID, Name ou Seletor correto do site
        await driver.findElement(By.id('formulario:pass')).sendKeys('123');

        // 4. Simular o clique no botão de envio ou apertar ENTER
        await driver.findElement(By.id('formulario:j_idt41')).sendKeys(Key.RETURN);

        // 5. Aguardar para verificar se a página seguinte carregou (ex: espera 5 segundos)
        await driver.sleep(5000);

    } catch (erro) {
        console.error('Ocorreu um erro durante a execução:', erro);
    } finally {
        // Fecha o navegador ao terminar
        await driver.quit();
    }
}

executarAutomacao();