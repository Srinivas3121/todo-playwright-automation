import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../utils/BasePage';

export class LoginPage extends BasePage {

    private readonly emailTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly signInButton: Locator;
    private readonly logoutButton: Locator;

    constructor(page: Page) {

        super(page);

        this.emailTextbox = page.getByRole('textbox', { name: 'email' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'password' });
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
        this.logoutButton = page.getByRole('button', { name: 'Logout' });

    }

    async navigate() {
        await super.navigate('/');
    }

    async login(email: string, password: string) {
        await this.emailTextbox.fill(email);
        await this.passwordTextbox.fill(password);
        await this.signInButton.click();
    }

    async verifyLoginSuccessful() {
        await expect(this.logoutButton).toBeVisible();
    }

    async logout() {
        await this.logoutButton.click();
    }
}