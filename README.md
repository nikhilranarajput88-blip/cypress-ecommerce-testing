# E-commerce Website Automation Testing Using Cypress

## Project Overview

This project focuses on automating the testing of an e-commerce website using **Cypress and JavaScript**.

The objective is to validate important e-commerce functionalities such as user registration, login, product search, cart management, checkout, and order placement through automated end-to-end testing.

The tests are performed on the publicly available [Automation Exercise](https://automationexercise.com/) website.

## Technologies Used

- **Programming Language:** JavaScript
- **Automation Framework:** Cypress 16.1.0
- **Runtime Environment:** Node.js
- **Package Manager:** npm
- **Browser:** Electron (Cypress bundled browser)
- **Code Editor:** Visual Studio Code
- **Version Control:** Git and GitHub

## Project Features

The project contains 101 automated test cases organized into 12 test specification files.

| Test Specification | Test Cases |
|---|---:|
| Account Management | 8 |
| Cart | 10 |
| Checkout | 8 |
| Home Page | 8 |
| Login Success | 5 |
| Login | 10 |
| Place Order | 8 |
| Products | 14 |
| Registration | 8 |
| Remove Cart | 6 |
| Search | 8 |
| Signup Success | 8 |
| **Total** | **101** |

## Project Structure

```text
cypress-ecommerce-testing/
│
├── cypress/
│   ├── e2e/
│   │   ├── account-management.cy.js
│   │   ├── cart.cy.js
│   │   ├── checkout.cy.js
│   │   ├── home.cy.js
│   │   ├── login-success.cy.js
│   │   ├── login.cy.js
│   │   ├── place-order.cy.js
│   │   ├── products.cy.js
│   │   ├── registration.cy.js
│   │   ├── remove-cart.cy.js
│   │   ├── search.cy.js
│   │   └── signup-success.cy.js
│   │
│   ├── fixtures/
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nikhilranarajput88-blip/cypress-ecommerce-testing.git
```

### 2. Navigate to the Project Directory

```bash
cd cypress-ecommerce-testing
```

### 3. Install Dependencies

```bash
npm install
```

## Running the Tests

### Interactive Mode

Launch the Cypress Test Runner:

```bash
npx cypress open
```

1. Select **E2E Testing**.
2. Choose **Electron** as the browser.
3. Click **Start E2E Testing in Electron**.
4. Select any test specification to execute it.

### Headless Mode

Run all test specifications from the terminal:

```bash
npx cypress run
```

## Testing Approach

The project uses end-to-end testing to verify user interactions and expected website behavior.

The tests cover:

- User registration and account management.
- Login and authentication workflows.
- Product browsing and searching.
- Adding and removing products from the shopping cart.
- Checkout and order placement.
- Validation of page elements and user-facing messages.

## Test Execution Environment

Electron is used as the primary browser for executing the Cypress tests. It is bundled with Cypress and provides a convenient environment for automated testing.

Chrome is not currently configured as a working execution environment for this project.

## Important Note

This project automates testing of an existing public e-commerce website. It does not develop or maintain the website's backend, database, or payment infrastructure.

Test results may vary depending on the availability and behavior of the target website.

## Author

**Nikhil Chauhan**

B.E. Computer Science and Engineering  
Chandigarh University

## Repository

[View Project on GitHub](https://github.com/nikhilranarajput88-blip/cypress-ecommerce-testing)
