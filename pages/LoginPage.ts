// AUTO-GENERATED — edit this file directly; use ordino_generate_code create/register_page for structural changes
import { BasePage } from './BasePage';
import { expect } from '@playwright/test';


export class LoginPage extends BasePage {
  readonly path = '/';

  // ── Locators ──────────────────────────────────────────────────────────
  // locator-helper: testid
  private usernameInput = this.page.getByTestId('username');
  // locator-helper: testid
  private passwordInput = this.page.getByTestId('password');
  // locator-helper: testid
  private loginButtonInput = this.page.getByTestId('login-button');
  // locator-helper: testid
  private titleDiv = this.page.getByTestId('title');

  // ── Steps ──────────────────────────────────────────────────────────────
  /**
   * Navigates to the login page.
   * @returns this for chaining
   */
  async step_navigate(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitForPageLoad();
    return this;
  }

  /**
   * Fills credentials and submits the login form.
   * @param username - Username (string)
   * @param password - Password (string)
   * @returns this for chaining
   */
  async step_login(username: string, password: string): Promise<this> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButtonInput.click();
    await this.page.waitForURL("**/inventory.html", { timeout: 15000 });
    return this;
  }

  // ── Verifies ───────────────────────────────────────────────────────────
  /**
   * Verifies the inventory page is visible.
   * @param title - Title (string)
   * @returns this for chaining
   */
  async verify_inventory_visible(title: string): Promise<this> {
    await this.titleDiv.waitFor({ state: 'visible' });
    await expect(this.titleDiv).toHaveText(title);
    return this;
  }
}
