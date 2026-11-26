
describe("E-Commerce Website - Registration Technical Testing", () => {
  const openRegistration = () => {
    cy.visit("/login");
  };

  const enterSignupDetails = (email) => {
    cy.get('[data-qa="signup-name"]').type("Registration Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();
    cy.url().should("include", "/signup");
  };

  it("should validate signup form visibility", () => {
    openRegistration();

    cy.get(".signup-form").should("be.visible");
    cy.get('[data-qa="signup-name"]').should("be.visible");
    cy.get('[data-qa="signup-email"]').should("be.visible");
  });

  it("should validate signup name field", () => {
    openRegistration();

    cy.get('[data-qa="signup-name"]')
      .should("have.attr", "type", "text");
  });

  it("should validate signup email field", () => {
    openRegistration();

    cy.get('[data-qa="signup-email"]')
      .should("have.attr", "type", "email");
  });

  it("should validate signup button availability", () => {
    openRegistration();

    cy.get('[data-qa="signup-button"]')
      .should("be.visible")
      .and("be.enabled");
  });

  it("should reject signup with empty required fields", () => {
    openRegistration();

    cy.get('[data-qa="signup-button"]').click();

    cy.url().should("include", "/login");
    cy.get(".signup-form").should("be.visible");
  });

  it("should reject an invalid email format", () => {
    openRegistration();

    cy.get('[data-qa="signup-name"]').type("Registration Tester");
    cy.get('[data-qa="signup-email"]').type("invalid-email");

    cy.get('[data-qa="signup-email"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("should open account information form for a new email", () => {
    openRegistration();

    const email = `registration${Date.now()}@example.com`;

    enterSignupDetails(email);

    cy.get("#password").should("be.visible");
    cy.get("#first_name").should("be.visible");
    cy.get("#last_name").should("be.visible");
    cy.get("#address1").should("be.visible");
  });

  it("should validate account information form fields", () => {
    openRegistration();

    const email = `registration${Date.now()}@example.com`;

    enterSignupDetails(email);

    cy.get("#password").should("have.attr", "type", "password");
    cy.get("#days").should("be.visible");
    cy.get("#months").should("be.visible");
    cy.get("#years").should("be.visible");
    cy.get("#country").should("be.visible");
    cy.get("#mobile_number").should("be.visible");
  });
});
