# Playwright SauceDemo Tests

End-to-end tests for the SauceDemo login, shopping cart, and checkout flows using Playwright Test. Tests are configured to run in Chromium, Firefox, and WebKit and produce both Playwright HTML and Allure reports.

## Requirements

- Node.js 20 or newer
- npm

## Setup

Install dependencies and the Playwright browsers:

```bash
npm install
npx playwright install
```

The committed `.env.example` contains public SauceDemo sample values for demonstration only. Copy it to `.env` in the project root for local runs. Do not put private credentials in `.env.example`; `.env` is ignored by Git. For GitHub Actions, configure `SAUCE_USERNAME`, `PASSWORD`, and `BASE_URL` as repository secrets.

Use `SAUCE_USERNAME` rather than `USERNAME`, since Windows may already define an environment variable named `USERNAME`.

## Run tests

Run the full suite in all configured browsers:

```bash
npm test
```

Run tests in one browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Allure report

Test runs write raw Allure results to `allure-results/`. Generate the HTML report and open it locally:

```bash
npm run allure:generate
npm run allure:open
```

The generated report is saved in `allure-report/`. Both the raw results and generated report are ignored by Git.

The standard Playwright HTML report is also generated in `playwright-report/` and can be opened with:

```bash
npx playwright show-report
```

## Project layout

```text
pages/                 Page Object Model classes
tests/                 Playwright test specs
playwright.config.js   Playwright and reporter configuration
```
