import { test as baseTest } from '@playwright/test'
import { UserPage } from '../pages/UserPage'

const test = baseTest.extend<{
    userPage: UserPage
}>({
    userPage: async ({ page }, use) => {
        await use(new UserPage(page))
    }
});
export default test;