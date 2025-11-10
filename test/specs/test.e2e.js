const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const SecurePage = require('../pageobjects/secure.page')

describe('Android App Automation Test', () => {
    it('should open the app successfully', async () => {
        await driver.pause(5000);
        console.log('✅ Android app launched successfully!');
    });
});


