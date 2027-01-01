
# Daraz Website Automation Testing

## Project Overview

This project automates UI testing of the Daraz.pk website using Playwright and JavaScript.

The purpose of this project is to test the search, filtering, product details and free shipping functionality of Daraz.

## Technologies Used

- JavaScript
- Node.js
- Playwright
- Visual Studio Code

## Project Structure

Assignment 5/
│
├── pages/
│   ├── HomePage.js
│   ├── SearchResultsPage.js
│   └── ProductPage.js
│
├── tests/
│   └── daraz.spec.js
│
├── utils/
│   └── helpers.js
│
├── playwright.config.js
├── package.json
└── README.md

## Test Cases

### Test 1: Search, Filter and Open Product

- Open Daraz.pk.
- Search for Electronics.
- Apply AutoJin brand filter.
- Apply price filter between Rs. 500 and Rs. 5000.
- Verify that products are available.
- Open a product and verify its details page.

### Test 2: Verify Free Shipping

- Open a Daraz product with free shipping.
- Locate the Standard Delivery option.
- Verify that the Free Shipping option is visible.

## Page Object Model

The project uses the Page Object Model (POM) to separate page interactions from test cases.

- HomePage.js handles homepage navigation and product searching.
- SearchResultsPage.js handles product filtering and selection.
- ProductPage.js handles product page navigation and shipping verification.

## Reusable Utilities

The helpers.js file contains reusable functions for:

- Locating product cards.
- Verifying product count.
- Verifying free shipping availability.

## Installation

Install project dependencies:

npm install

Install Playwright browsers:

npx playwright install

## Running Tests

Run all tests:

npx playwright test

Run Daraz tests in headed mode:

npx playwright test tests/daraz.spec.js --project=chromium --headed

## Test Report

To view the HTML test report:

npx playwright show-report
