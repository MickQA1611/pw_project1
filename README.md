# Playwright Test Automation for Test Automation Practice

This project automates the testing of https://testautomationpractice.blogspot.com/ using Playwright.

## Setup

1. Install dependencies: `npm install`
2. Install browsers: `npx playwright install`

## Running Tests

- Run all tests: `npm test`
- Run specific test: `npx playwright test tests/smoke.spec.js`
- Run with tags: `npx playwright test --grep "@smoke"`

## Reporting

- HTML Report: `npx playwright show-report`
- Allure Report: `npm run report`

## Folder Structure

- `tests/`: Test files
- `pages/`: Page Object Models
- `utils/`: Utilities like logger, data factory
- `fixtures/`: Custom test fixtures
- `config/`: Configuration files

## CI/CD

Tests run on GitHub Actions on push/PR to main branch.