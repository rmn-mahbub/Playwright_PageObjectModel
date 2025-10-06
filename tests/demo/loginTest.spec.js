import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login'


test('test', async ({ page }) => {

  const Login = new LoginPage(page)

  await Login.gotoLoginPage()
  await Login.login('standard_user', 'secret_sauce')

  // Assertion
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page).toHaveScreenshot();
});