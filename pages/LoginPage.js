class LoginPage {
	constructor(page) {
		this.page = page;
		this.usernameField = page.locator('[data-test="username"]');
		this.passwordField = page.locator('[data-test="password"]');
		this.loginButton = page.locator('[name="login-button"]');
	}
	async goto() {
		await this.page.goto(process.env.BASE_URL);
	}

	async login(username, password) {
		await this.usernameField.fill(username);
		await this.passwordField.fill(password);
		await this.loginButton.click();
	}
}

module.exports = { LoginPage };
