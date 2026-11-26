
describe("E-Commerce Website - Account Management", () => {

  const registerUser = () => {
    const email = `account${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;
    const password = "Test@12345";

    cy.visit("/login");

    cy.get('[data-qa="signup-name"]').type("Account Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.get('[data-qa="password"]').type(password);
    cy.get('[data-qa="days"]').select("10");
    cy.get('[data-qa="months"]').select("5");
    cy.get('[data-qa="years"]').select("2000");

    cy.get('[data-qa="first_name"]').type("Account");
    cy.get('[data-qa="last_name"]').type("Tester");
    cy.get('[data-qa="address"]').type("123 Test Street");
    cy.get('[data-qa="country"]').select("India");
    cy.get('[data-qa="state"]').type("Punjab");
    cy.get('[data-qa="city"]').type("Ludhiana");
    cy.get('[data-qa="zipcode"]').type("141001");
    cy.get('[data-qa="mobile_number"]').type("9876543210");

    cy.get('[data-qa="create-account"]').click();
    cy.contains("Account Created!").should("be.visible");
    cy.get('[data-qa="continue-button"]').click();

    return { email, password };
  };

  it("should open the login page", () => {
    cy.visit("/login");

    cy.contains("Login to your account").should("be.visible");
    cy.url().should("include", "/login");
  });

  it("should display all login form fields", () => {
    cy.visit("/login");

    cy.get('[data-qa="login-email"]').should("be.visible");
    cy.get('[data-qa="login-password"]').should("be.visible");
    cy.get('[data-qa="login-button"]').should("be.visible");
  });

  it("should display the account registration form", () => {
    cy.visit("/login");

    cy.contains("New User Signup!").should("be.visible");
    cy.get('[data-qa="signup-name"]').should("be.visible");
    cy.get('[data-qa="signup-email"]').should("be.visible");
    cy.get('[data-qa="signup-button"]').should("be.visible");
  });

  it("should navigate to the homepage from the login page", () => {
    cy.visit("/login");

    cy.contains("Home").click();
    cy.url().should("eq", "https://automationexercise.com/");
    cy.get("body").should("be.visible");
  });

  it("should reject login with invalid credentials", () => {
    cy.visit("/login");

    cy.get('[data-qa="login-email"]').type("wronguser@example.com");
    cy.get('[data-qa="login-password"]').type("WrongPassword123");
    cy.get('[data-qa="login-button"]').click();

    cy.contains("Your email or password is incorrect!")
      .should("be.visible");
  });

  it("should create a new user account successfully", () => {
    registerUser();

    cy.contains("Logged in as").should("be.visible");
    cy.contains("Delete Account").should("be.visible");
  });

  it("should log out a logged-in user", () => {
    registerUser();

    cy.contains("Logged in as").should("be.visible");
    cy.contains("Logout").click();

    cy.url().should("include", "/login");
    cy.contains("Login to your account").should("be.visible");
  });

  it("should delete a registered user account", () => {
    registerUser();

    cy.contains("Delete Account").click();

    cy.contains("Account Deleted!").should("be.visible");
    cy.get('[data-qa="continue-button"]').click();

    cy.url().should("eq", "https://automationexercise.com/");
  });

});
