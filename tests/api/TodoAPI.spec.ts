import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/ApiHelper';

let token: string;
let taskId: string;

test.describe('Todo API Tests', () => {

    test.beforeEach(async ({ request }) => {

        token = await ApiHelper.getToken(request);

    });

    test('Verify user can get all tasks', async ({ request }) => {

        const response = await ApiHelper.getTasks(request, token);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody)).toBeTruthy();

    });

    test('Verify user can create a task', async ({ request }) => {

        const title = `API Task ${Date.now()}`;

        taskId = await ApiHelper.createTask(
            request,
            token,
            title,
            'Created using Playwright API'
        );

        expect(taskId).toBeTruthy();

    });

    test('Verify user can update task status', async ({ request }) => {

        taskId = await ApiHelper.createTask(
            request,
            token,
            `API Task ${Date.now()}`,
            'Created using Playwright API'
        );

        const response = await ApiHelper.updateTask(
            request,
            token,
            taskId
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.done).toBe(true);

    });

    test('Verify user can delete a task', async ({ request }) => {

        taskId = await ApiHelper.createTask(
            request,
            token,
            `API Task ${Date.now()}`,
            'Created using Playwright API'
        );

        const response = await ApiHelper.deleteTask(
            request,
            token,
            taskId
        );

        expect(response.status()).toBe(204);

    });

    test('Verify unauthorized user cannot access tasks', async ({ request }) => {

        const response = await request.get('http://localhost:4000/tasks');

        expect(response.status()).toBe(401);

        const responseBody = await response.json();

        expect(responseBody.error).toBeTruthy();

    });

});