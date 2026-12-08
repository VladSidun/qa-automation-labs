import { expect, test } from '../fixtures/internet';

test.beforeEach(async ({ dialogsPage }) => {
  await dialogsPage.open();
});

test('alert приймається та показує підтвердження', async ({ dialogsPage }) => {
  expect(await dialogsPage.acceptAlert()).toEqual({
    type: 'alert',
    message: 'I am a JS Alert',
  });
  await expect(dialogsPage.result).toHaveText(
    'You successfully clicked an alert',
  );
});

test('confirm скасовується та показує Cancel', async ({ dialogsPage }) => {
  expect(await dialogsPage.cancelConfirmation()).toEqual({
    type: 'confirm',
    message: 'I am a JS Confirm',
  });
  await expect(dialogsPage.result).toHaveText('You clicked: Cancel');
});

test('prompt приймає та відображає введений текст', async ({ dialogsPage }) => {
  const value = 'Тестове значення';
  expect(await dialogsPage.answerPrompt(value)).toEqual({
    type: 'prompt',
    message: 'I am a JS prompt',
  });
  await expect(dialogsPage.result).toHaveText('You entered: ' + value);
});
