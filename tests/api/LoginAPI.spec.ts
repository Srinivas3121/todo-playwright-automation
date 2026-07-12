import { test, expect } from '@playwright/test';
import { testData } from '../../test-data/testData';

test.describe('Login API Tests', () => {

    test('Verify successful login', async ({ request }) => {

        const response = await request.post('http://localhost:4000/auth/login', {
            data: {
                email: testData.login.email,
                password: testData.login.password
            }
        });

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.token).toBeTruthy();
        expect(responseBody.user.email).toBe(testData.login.email);

    });

    test('Verify login with invalid password', async ({ request }) => {

        const response = await request.post('http://localhost:4000/auth/login', {
            data: {
                email: testData.login.email,
                password: testData.invalidLogin.password
            }
        });

        expect(response.status()).toBe(401);

        const responseBody = await response.json();

        expect(responseBody.error).toBeTruthy();

    });

    test('Verify login with empty email', async ({ request }) => {

        const response = await request.post('http://localhost:4000/auth/login', {
            data: {
                email: '',
                password: testData.login.password
            }
        });

        expect(response.status()).toBe(401);

        const responseBody = await response.json();

        expect(responseBody.error).toBeTruthy();

    });

    test('Verify login with empty password', async ({ request }) => {

        const response = await request.post('http://localhost:4000/auth/login', {
            data: {
                email: testData.login.email,
                password: ''
            }
        });

        expect(response.status()).toBe(401);

        const responseBody = await response.json();

        expect(responseBody.error).toBeTruthy();

    });

});