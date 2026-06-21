// spec: .ordino/stories/login.story.md
import { test } from '@config/page.config';
import { loginExpected as expected } from '@config/page-loader';

test.describe('SauceDemo - Login', () => {
  // scenario: Successful Login
  test('[AC-1] should log in and show inventory', async ({ loginPage }) => {
    await loginPage.step_navigate();
    await loginPage.step_login(process.env.LOGIN_USERNAME!, process.env.LOGIN_PASSWORD!);
    await loginPage.verify_inventory_visible(expected.inventoryTitle);
  });
});
