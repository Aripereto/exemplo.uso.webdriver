import assert from "node:assert";
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';

describe('Testes do Modulo de Login', function() {
    it('Deve permitir o login quando as credencias forem validas', async () => {

        //arrange (Criar constantes com credenciais e mensagens esperadas)
        const driver = await new Builder().forBrowser(Browser.CHROME).build();
        await driver.get('https://quick-notes.club/');
      
        //act (Interagir com a aplicação fazendo login)
        await driver.findElement(By.id('login-email')).sendKeys('riri_pereto@hotmail.com')
        await driver.findElement(By.id('login-password')).sendKeys('12345678', Key.RETURN);
       
        //assert (Validar que o teste passou)
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000)
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, ARIANE.PERETO');
        await driver.quit();
        
        });
    });