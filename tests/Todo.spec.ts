import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { TodoPage } from '../Pages/TodoPage';
import { testData } from '../test-data/testData';
import { TestDataGenerator } from '../utils/TestDataGenerator';

let loginPage: LoginPage;
let todoPage: TodoPage;

test.describe('Todo Tests', () => {

    test.beforeEach(async ({ page }) => {
        
        loginPage = new LoginPage(page);
        todoPage = new TodoPage(page);

        await loginPage.navigate();
        await loginPage.login(testData.login.email,testData.login.password);
        await loginPage.verifyLoginSuccessful();
    });

    test('Verify user can add a new task', async () => {
        const taskTitle = TestDataGenerator.getTaskTitle();
        await todoPage.addTask(taskTitle, testData.task.description);
        await todoPage.verifyTaskAdded(taskTitle);
    });

    test('Verify user can mark a task as done', async () => {
        const taskTitle = TestDataGenerator.getTaskTitle();
        await todoPage.addTask(taskTitle, testData.task.description);
        await todoPage.markTaskAsDone(taskTitle);
        await todoPage.verifyTaskCompleted(taskTitle);
    });

    test('Verify user can delete a task', async () => {
        const taskTitle = TestDataGenerator.getTaskTitle();
        await todoPage.addTask(taskTitle, testData.task.description);
        await todoPage.deleteTask(taskTitle)
        await todoPage.verifyTaskDeleted(taskTitle);
    });
});