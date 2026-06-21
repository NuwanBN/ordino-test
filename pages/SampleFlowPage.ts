// AUTO-GENERATED — edit this file directly; use ordino_generate_code create/register_page for structural changes
import { BasePage } from './BasePage';
import { expect } from '@playwright/test';


export class SampleFlowPage extends BasePage {
  readonly path = process.env.SAMPLE_FLOW_BASE_URL || '/';

  // ── Locators ──────────────────────────────────────────────────────────
  // locator-helper: testid_xpath
  private emailInput = this.page.locator('//*[@e2e="email"]');
  // locator-helper: testid_xpath
  private passwordInput = this.page.locator('//*[@e2e="password"]');
  // locator-helper: testid_xpath
  private loginButton = this.page.locator('//*[@e2e="login"]');
  // locator-helper: role_name
  private welcomeHeading = this.page.getByRole('heading', { name: 'Welcome,', exact: true });

  // ── Steps ──────────────────────────────────────────────────────────────
  /**
   * Navigates to the recorded sample flow start page.
   * @returns this for chaining
   */
  async step_navigate(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitForPageLoad();
    return this;
  }

  /**
   * Fills credentials and submits the sign-in form.
   * @param email - Email (string)
   * @param password - Password (string)
   * @returns this for chaining
   */
  async step_sign_in(email: string, password: string): Promise<this> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    return this;
  }

  /**
   * Opens the recorded home page after sign-in.
   * @returns this for chaining
   */
  async step_open_recorded_home(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitForPageLoad();
    return this;
  }

  // ── Verifies ───────────────────────────────────────────────────────────
  /**
   * Verifies the welcome dashboard is visible.
   * @param welcomeText - Welcome Text (string)
   * @returns this for chaining
   */
  async verify_welcome_dashboard_visible(welcomeText: string): Promise<this> {
    await this.welcomeHeading.waitFor({ state: 'visible' });
    await expect(this.welcomeHeading).toContainText(welcomeText);
    return this;
  }
}
