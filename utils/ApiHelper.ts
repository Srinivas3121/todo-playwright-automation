import { APIRequestContext, expect } from '@playwright/test';
import { testData } from '../test-data/testData';

export class ApiHelper {

    static async getToken(request: APIRequestContext): Promise<string> {

        const response = await request.post('http://localhost:4000/auth/login', {
            data: {
                email: testData.login.email,
                password: testData.login.password
            }
        });

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        return responseBody.token;
    }

    static async createTask(
        request: APIRequestContext,
        token: string,
        title: string,
        description: string
    ): Promise<string> {

        const response = await request.post('http://localhost:4000/tasks', {

            headers: {
                Authorization: `Bearer ${token}`
            },

            data: {
                title,
                description
            }

        });

        expect(response.status()).toBe(201);

        const responseBody = await response.json();

        return responseBody.id;
    }

    static async getTasks(
        request: APIRequestContext,
        token: string
    ) {

        return await request.get('http://localhost:4000/tasks', {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

    }

    static async updateTask(
        request: APIRequestContext,
        token: string,
        taskId: string
    ) {

        return await request.put(`http://localhost:4000/tasks/${taskId}`, {

            headers: {
                Authorization: `Bearer ${token}`
            },

            data: {
                done: true
            }

        });

    }

    static async deleteTask(
        request: APIRequestContext,
        token: string,
        taskId: string
    ) {

        return await request.delete(`http://localhost:4000/tasks/${taskId}`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

    }

}