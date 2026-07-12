import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../utils/BasePage';

export class TodoPage extends BasePage {

    private readonly taskTitleTextbox: Locator;
    private readonly descriptionTextbox: Locator;
    private readonly addTaskButton: Locator;

    constructor(page: Page) 
    {super(page);
        this.taskTitleTextbox = page.getByRole('textbox', { name: 'Task title' });
        this.descriptionTextbox = page.getByRole('textbox', { name: 'Description (optional)' });
        this.addTaskButton = page.getByRole('button', { name: 'Add Task' });
    }

    async addTask(title: string, description: string) {
        await this.taskTitleTextbox.fill(title);
        await this.descriptionTextbox.fill(description);
        await this.addTaskButton.click();
    }

    async verifyTaskAdded(title: string) {
        await expect(this.page.getByRole('listitem').filter({ hasText: title })).toBeVisible();
    }

    async markTaskAsDone(title: string) {
        await this.page.getByRole('listitem').filter({ hasText: title }).getByRole('checkbox').click();
    }

    async verifyTaskCompleted(title: string) {
        await expect( this.page.getByRole('listitem').filter({ hasText: title }).getByRole('checkbox')).toBeChecked();
    }

    async deleteTask(title: string) {
        await this.page.getByRole('listitem').filter({ hasText: title }).getByRole('button').click();
    }

    async verifyTaskDeleted(title: string) {
        await expect(this.page.getByRole('listitem').filter({ hasText: title })).toHaveCount(0);
    }
}