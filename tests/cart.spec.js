//@ts-check
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const InventoryPage = require("../pages/InventoryPage");
require("dotenv/config");

test.describe("user can add and remove items from the cart , checkout", () => {
	test("add and items To the cart", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(process.env.SAUCE_USERNAME, process.env.PASSWORD);
		const inventoryPage = new InventoryPage.InventoryPage(page);
		await inventoryPage.addItemToCart("Sauce Labs Backpack");
		await inventoryPage.addItemToCart("Sauce Labs Bike Light");
		await expect(inventoryPage.cartBadge).toHaveText("2");
	});
	test("remove items from the cart", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(process.env.SAUCE_USERNAME, process.env.PASSWORD);
		const inventoryPage = new InventoryPage.InventoryPage(page);
		await inventoryPage.addItemToCart("Sauce Labs Backpack");
		await inventoryPage.addItemToCart("Sauce Labs Bike Light");
		await inventoryPage.removeItemFromCart("Sauce Labs Backpack");
		await expect(inventoryPage.cartBadge).toHaveText("1");
	});

	test("checkout process with items", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(process.env.SAUCE_USERNAME, process.env.PASSWORD);
		const inventoryPage = new InventoryPage.InventoryPage(page);
		await inventoryPage.addItemToCart("Sauce Labs Backpack");
		await inventoryPage.cartBadge.click();
		await expect(page).toHaveURL(/.*cart.html/);
		await inventoryPage.checkoutButton.click();
		await inventoryPage.info("John", "Doe", "12345");
		await inventoryPage.finishButton.click();
		await expect(page).toHaveURL(/.*checkout-complete.html/);
	});

	test("checkout process with out items", async ({ page }) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(process.env.SAUCE_USERNAME, process.env.PASSWORD);
		const inventoryPage = new InventoryPage.InventoryPage(page);
		await inventoryPage.cartBadge.click();
		await expect(page).toHaveURL(/.*cart.html/);
		await inventoryPage.checkoutButton.click();
		await inventoryPage.info("John", "Doe", "12345");
		await inventoryPage.finishButton.click();
		await expect(page).not.toHaveURL(/.*checkout-step-two.html/);
	});
});
