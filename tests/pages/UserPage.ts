import { Page, Locator, expect } from '@playwright/test';
import { User } from '../utils/user.type';

export class UserPage {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly professionInput: Locator;
    readonly genderSelect: Locator;
    readonly dobInput: Locator;
    readonly addUserButton: Locator;
    readonly userTable: Locator;
    readonly userRows: Locator;
    readonly updateButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.locator('input[name="name"]');
        this.genderSelect = page.locator('select[name="gender"]');
        this.professionInput = page.locator('input[name="profession"]');
        this.dobInput = page.locator('div.react-datepicker__input-container input');
        this.addUserButton = page.getByRole('button', { name: 'Add new user' });
        this.userTable = page.locator('table').first();
        this.userRows = page.locator('tbody tr');
        this.updateButton = page.getByRole('button', { name: 'Update' });
    }

    getDeleteUserButton(user: User) {
        return this.page.locator(`//*//table/tbody//*[contains(text(),'${user.name}')]/../td[5]/*[contains(text(),'delete')]`);
    }

    getEditUserButton(user: User) {
        return this.page.locator(`//*//table/tbody//*[contains(text(),'${user.name}')]/../td[5]/*[contains(text(),'edit')]`);
    }

    getUserGender(user: User) {
        return this.page.locator(`//*//table/tbody//*[contains(text(),'${user.name}')]/../td[1]`);
    }

    getUserProfession(user: User) {
        return this.page.locator(`//*//table/tbody//*[contains(text(),'${user.name}')]/../td[4]`);
    }

    getUserDateOfBirth(user: User) {
        return this.page.locator(`//*//table/tbody//*[contains(text(),'${user.name}')]/../td[3]`);
    }

    async navigateTo() {
        await this.page.goto('/');
    }

    async fillUserForm(user: User) {
        if (user.gender) {
            await this.genderSelect.selectOption(`${user.gender}`);
        }
        await this.nameInput.fill(user.name);
        if (user.profession) {
            await this.professionInput.fill(user.profession);
        }
        if (user.dateOfBirth) {
            await this.dobInput.click();
            await this.dobInput.fill(user.dateOfBirth);
            await this.dobInput.press('Enter');
        }
    }

    async clickAddUser(force?: boolean) {
        if (force) {
            await this.addUserButton.click({ force: true });
        } else {
            await this.addUserButton.click();
        }
    }

    async clickUpdateUser(force?: boolean) {
        if (force) {
            await this.updateButton.click({ force: true });
        } else {
            await this.updateButton.click();
        }
    }

    async getValidationErrors() {
        return this.page.locator('.form-error').allTextContents();
    }

    async findRecordByName(user: User) {
        await this.page.locator('tr', { hasText: user.name }).isVisible();
    }

    async readRecordData(user: User) {
        console.log(await this.page.locator('tr', { hasText: user.name }).allTextContents());
        if (user.gender) {
            await expect(this.getUserGender(user)).toHaveText(user.gender);
        }
        if (user.profession) {
            await expect(this.getUserProfession(user)).toHaveText(user.profession);
        }
        if (user.dateOfBirth) {
            await expect(this.getUserDateOfBirth(user)).toHaveText(user.dateOfBirth);
        }
        return this.page.locator('tr', { hasText: user.name }).allTextContents();
    }

    async validateRecordIsNotPresent(user: User) {
        await expect(this.page.locator('tr', { hasText: user.name })).not.toBeVisible();
    }

    async validateDobIsSaved(user: User) {
        await this.page.locator('tr', { hasText: user.dateOfBirth }).isVisible();
    }

    async editUser(user: User, newUser: User) {
        await this.getEditUserButton(user).click();
        await this.fillUserForm(newUser);
    }

    async deleteUser(user: User) {
        await this.getDeleteUserButton(user).click();
    }
}
