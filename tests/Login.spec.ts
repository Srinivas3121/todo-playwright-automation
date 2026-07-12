import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { testData } from '../test-data/testData';

test.describe('Login Tests', () => {

    test('Verify user can login successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            testData.login.email,
            testData.login.password
        );

        await loginPage.verifyLoginSuccessful();

    });

});