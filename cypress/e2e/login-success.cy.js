
describe("E-Commerce Website - Successful Login Testing", () => {
  const createAccountAndLogin = () => {
    const email = `success${Date.now()}${Math.floor(Math.random() * 10000)}@example.com`;
    const password = "Test@12345";

    cy.visit("/login");

    cy.get('[data-qa="signup-name"]').type("Success Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.url().should("include", "/signup");

    cy.get("#password").should("be.visible").type(password);
    cy.get("#id_gender1").check();
    cy.get("#days").select("10");
    cy.get("#months").select("May");
    cy.get("#years").select("2000");

    cy.get("#first_name").type("Success");
    cy.get("#last_name").type("Tester");
    cy.get("#company").type("Testing Company");
    cy.get("#address1").type("123 Test Street");
    cy.get("#country").select("India");
    cy.get("#state").type("Punjab");
    cy.get("#city").type("Mohali");
    cy.get("#zipcode").type("160055");
    cy.get("#mobile_number").type("9876543210");

    cy.get('[data-qa="create-account"]').click();

    cy.get('[data-qa="account-created"]')
      .should("be.visible");

    cy.get('[data-qa="continue-button"]').click();

    cy.contains("a", "Logged in as Success Tester")
      .should("be.visible");

    return { email, password };
  };

  it("should display the authenticated username", () => {
    createAccountAndLogin();

    cy.contains("a", "Logged in as Success Tester")
      .should("be.visible");
  });

  it("should display logout option after successful authentication", () => {
    createAccountAndLogin();

    cy.contains("a", "Logout")
      .should("be.visible");
  });

  it("should maintain login status while navigating to products", () => {
    createAccountAndLogin();

    cy.visit("/products");

    cy.contains("a", "Logged in as Success Tester")
      .should("be.visible");
  });

  it("should maintain authenticated state after page refresh", () => {
    createAccountAndLogin();

    cy.reload({ timeout: 120000 });

    cy.contains("a", "Logged in as Success Tester")
      .should("be.visible");
  });

  it("should terminate the authenticated session after logout", () => {
    createAccountAndLogin();

    cy.contains("a", "Logout")
      .should("be.visible")
      .click();

    cy.url().should("include", "/login");

    cy.get('[data-qa="login-button"]')
      .should("be.visible");
  });
});
