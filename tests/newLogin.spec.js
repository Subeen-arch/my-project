import { test } from "@playwright/test";
import { LoginPage } from "../PageObjects/login_po.js";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("Valid login tests", () => {
  test("Login using valid username and password", async ({ page }) => {
    const login = new LoginPage(page);

    await login.login("username", "password");
    await login.verifyValidLogin();
  });
});

test.describe("Invalid login tests", () => {
  test("Login using valid username and invalid password", async ({ page }) => {
    const login = new LoginPage(page);

    await login.login("username", "wrongpassword");
    await login.verifyInvalidLogin();
  });

  test("Login using invalid username and valid password", async ({ page }) => {
    const login = new LoginPage(page);

    await login.login("wrongusername", "password");
    await login.verifyInvalidLogin();
  });

  test("Login using invalid username and invalid password", async ({
    page,
  }) => {
    const login = new LoginPage(page);

    await login.login("wrongusername", "wrongpassword");
    await login.verifyInvalidLogin();
  });
});
