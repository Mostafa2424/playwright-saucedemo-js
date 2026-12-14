class InventoryPage {
	constructor(page) {
		this.page = page;
		this.inventoryContainer = page.getByTestId("inventory_container");
		this.inventoryList = page.locator('[data-test="inventory-list"]');
		this.inventoryItem = page.locator('[data-test="inventory-item-description"]');
		this.addToCartButton = page.getByText("Add to cart");
		this.removeButtons = page.getByText("Remove");
		this.cartBadge = page.locator("a.shopping_cart_link");
		this.firstNameField = page.getByLabel("First Name");
		this.lastNameField = page.getByLabel("Last Name");
		this.zipCodeField = page.getByLabel("Zip/Postal Code");
		this.checkoutButton = page.getByText("Checkout");
		this.continueButton = page.getByText("Continue");
		this.finishButton = page.getByText("Finish");
	}
	async addItemToCart(itemName) {
		const item = this.inventoryItem.filter({ hasText: itemName });
		const addToCartButton = item.locator('button:has-text("Add to cart")');
		await addToCartButton.click();
	}
	async removeItemFromCart(itemName) {
		const item = this.inventoryItem.filter({ hasText: itemName });
		const removeButton = item.locator('button:has-text("Remove")');
		await removeButton.click();
	}

	async info(firstName, lastName, zipCode) {
		await this.firstNameField.fill(firstName);
		await this.lastNameField.fill(lastName);
		await this.zipCodeField.fill(zipCode);
		await this.continueButton.click();
	}
}

module.exports = { InventoryPage };
