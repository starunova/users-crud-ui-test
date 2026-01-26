import test from './utils/pages';
import { expect } from '@playwright/test';
import { User } from './utils/user.type';
import { generateUser, generateNoProfessionUser, generateUserWithLongName, generateUserWithShortName } from './helpers/user-data';

const TIMEZONES = [
  { id: 'America/Los_Angeles', locale: 'en-US', offset: 'UTC-8', label: 'US Pacific' },
  { id: 'Australia/Sydney', locale: 'en-AU', offset: 'UTC+11', label: 'Australia' },
  { id: 'Europe/London', locale: 'en-GB', offset: 'UTC+1', label: 'UK' }
];

test.describe('User Management CRUD', () => {

  let user: User;
  let updatedUser: User;

  TIMEZONES.forEach(({ id, locale, label }) => {
    test.describe(`Timezone: ${label}`, () => {
      test.use({
        timezoneId: id,
        locale: locale
      });

      test.beforeEach(async ({ userPage }) => {
        user = generateUser('male');
        updatedUser = { ...user, name: "Updated Name" };
        await userPage.navigateTo();
      });

      test(`CRUD User test`, async ({ userPage }) => {

        console.log(`User: ${JSON.stringify(user)}`);
        console.log(`Updated User: ${JSON.stringify(updatedUser)}`);

        await test.step('Create a new user', async () => {
          await userPage.fillUserForm(user);
          await userPage.clickAddUser();
          await userPage.findRecordByName(user);
        });

        // test will fail for US Los Angeles because day of DoB is saved incorrectly: -1 day
        await test.step('Read the user', async () => {
          await userPage.readRecordData(user);
        });

        await test.step('Update the user', async () => {
          await userPage.editUser(user, updatedUser);
          await userPage.clickUpdateUser();
          await userPage.findRecordByName(updatedUser);
        });

        await test.step('Delete the user', async () => {
          await userPage.deleteUser(updatedUser);
          await userPage.validateRecordIsNotPresent(updatedUser);
        });
      });
    });
  });
});

test.describe('User CRUD Validations', () => {

  let userShortName: User;
  let userLongName: User;
  let userNoProfession: User;
  let user: User;

  test.beforeEach(async ({ userPage }) => {
    userShortName = generateUserWithShortName('male');
    userLongName = generateUserWithLongName('female');
    userNoProfession = generateNoProfessionUser(undefined);
    user = generateUser('female');
    await userPage.navigateTo();
  });

  test('Validate name length error upon user addition', async ({ userPage }) => {
    await test.step(`Validation should prevent adding user ${userShortName.name} with too short name`, async () => {
      console.log(`User with too short name: ${JSON.stringify(userShortName)}`);
      await userPage.fillUserForm(userShortName);
      await userPage.nameInput.blur();
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('name is too short'))).toBeTruthy();
    });

    await test.step(`Validation should prevent adding user ${userLongName.name} with too long name`, async ({ }) => {
      console.log(`User with too long name: ${JSON.stringify(userLongName)}`);
      await userPage.fillUserForm(userLongName);
      await userPage.nameInput.blur();
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('name is too long'))).toBeTruthy();
    });
  });

  test('Validate profession required upon user addition', async ({ userPage }) => {
    await test.step(`Should be unable to add user ${userNoProfession.name} without profession`, async () => {
      console.log(`User with no profession: ${JSON.stringify(userNoProfession)}`);
      await userPage.fillUserForm(userNoProfession);
      await userPage.professionInput.blur();
      await expect(userPage.addUserButton).toBeDisabled();
      await userPage.clickAddUser(true);
      await userPage.validateRecordIsNotPresent(userNoProfession);
    });

    // test will fail because of no proper validation message and validation is not triggered unless interacted with the field
    await test.step(`Validation should prevent adding user ${userNoProfession.name} without profession`, async () => {
      await userPage.fillUserForm(userNoProfession);
      await userPage.professionInput.blur();
      await userPage.clickAddUser(true);
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('This field is required'))).toBeTruthy();
    });
  });

  test('Check profession validation is in place upon user update', async ({ userPage }) => {
    await test.step(`Should be unable to update user ${user.name} without profession`, async () => {
      console.log(`User: ${JSON.stringify(user)}`);
      await userPage.fillUserForm(user);
      await userPage.clickAddUser();
      await userPage.findRecordByName(user);
      await userPage.editUser(user, { ...user, profession: '' });
      await userPage.professionInput.clear();
      await userPage.clickUpdateUser(true);
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('This field is required'))).toBeTruthy();
    });
  });

  test('Check name validation is in place upon user update', async ({ userPage }) => {
    await test.step(`Should be unable to update user ${user.name} with too short of a name`, async () => {
      console.log(`User: ${JSON.stringify(user)}`);
      await userPage.fillUserForm(user);
      await userPage.clickAddUser();
      await userPage.findRecordByName(user);
      await userPage.editUser(user, { ...user, name: 'Al' });
      await userPage.nameInput.blur();
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('name is too short'))).toBeTruthy();
    });

    await test.step(`Should be unable to update user ${user.name} with too long of a name`, async () => {
      console.log(`User: ${JSON.stringify(user)}`);
      await userPage.navigateTo();
      await userPage.fillUserForm(user);
      await userPage.clickAddUser();
      await userPage.findRecordByName(user);
      await userPage.editUser(user, { ...user, name: 'AlonaAndriivnaStarunova' });
      await userPage.nameInput.blur();
      const errors = await userPage.getValidationErrors();
      expect(errors.some(e => e.includes('name is too long'))).toBeTruthy();
    });
  });

});
