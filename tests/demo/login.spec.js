import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login'


test('test', async ({ page }) => {

  const Login = new LoginPage(page)

  Login.gotoLoginPage()
  Login.login('standard_user', 'secret_sauce')

});