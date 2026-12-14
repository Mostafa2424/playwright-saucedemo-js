//@ts-check
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
import "dotenv/config";

test.describe("Login Tests", () => {
	test("Login with valid credentials", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(process.env.SAUCE_USERNAME, process.env.PASSWORD);
		await expect(page.getByText("Swag Labs")).toContainText("Swag Labs");
	});
	test("Login with invalid credentials", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login("user", "password");
		await expect(loginPage.page.getByRole("alert")).toContainText(
			"Epic sadface: Username and password do not match any user in this service",
		);
	});
});
