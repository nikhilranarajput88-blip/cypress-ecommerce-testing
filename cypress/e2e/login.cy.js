
describe("E-Commerce Website - Login Technical Testing", () => {
  const createTestAccount = () => {
    const email = `login${Date.now()}${Math.floor(Math.random() * 10000)}@example.com`;
    const password = "Test@12345";

    cy.visit("/login");

    cy.get('[data-qa="signup-name"]').type("Login Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.url().should("include", "/signup");

    cy.get("#password").should("be.visible").type(password);
    cy.get("#id_gender1").check();
    cy.get("#days").select("10");
    cy.get("#months").select("May");
    cy.get("#years").select("2000");

    cy.get("#first_name").type("Login");
    cy.get("#last_name").type("Tester");
    cy.get("#company").type("Testing Company");
    cy.get("#address1").type("123 Test Street");
    cy.get("#country").select("India");
    cy.get("#state").type("Punjab");
    cy.get("#city").type("Mohali");
    cy.get("#zipcode").type("160055");
    cy.get("#mobile_number").type("9876543210");

    cy.get('[data-qa="create-account"]').click();
    cy.get('[data-qa="account-created"]').should("be.visible");
    cy.get('[data-qa="continue-button"]').click();

    cy.contains("a", "Logout").should("be.visible").click();

    return { email, password };
  };

  beforeEach(() => {
    cy.visit("/login");
  });

  it("should validate login form visibility", () => {
    cy.get(".login-form").should("be.visible");
    cy.get('form[action="/login"]').should("exist");
  });

  it("should validate login email field properties", () => {
    cy.get('[data-qa="login-email"]')
      .should("be.visible")
      .and("have.attr", "type", "email");
  });

  it("should validate login password field properties", () => {
    cy.get('[data-qa="login-password"]')
      .should("be.visible")
      .and("have.attr", "type", "password");
  });

  it("should validate login submit button", () => {
    cy.get('[data-qa="login-button"]')
      .should("be.visible")
      .and("be.enabled");
  });

  it("should reject incorrect login credentials", () => {
    cy.get('[data-qa="login-email"]').type("invaliduser@example.com");
    cy.get('[data-qa="login-password"]').type("WrongPassword123");
    cy.get('[data-qa="login-button"]').click();

    cy.get(".login-form p")
      .should("be.visible")
      .and("contain", "Your email or password is incorrect!");
  });

  it("should reject an incorrect password", () => {
    const account = createTestAccount();

    cy.get('[data-qa="login-email"]').type(account.email);
    cy.get('[data-qa="login-password"]').type("WrongPassword123");
    cy.get('[data-qa="login-button"]').click();

    cy.get(".login-form p")
      .should("be.visible")
      .and("contain", "Your email or password is incorrect!");
  });

  it("should validate password masking", () => {
    cy.get('[data-qa="login-password"]')
      .type("Test@12345")
      .and("have.attr", "type", "password");
  });

  it("should reject an invalid email format", () => {
    cy.get('[data-qa="login-email"]').type("invalid-email");
    cy.get('[data-qa="login-password"]').type("Test@12345");

    cy.get('[data-qa="login-email"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it("should authenticate a registered user successfully", () => {
    const account = createTestAccount();

    cy.get('[data-qa="login-email"]').type(account.email);
    cy.get('[data-qa="login-password"]').type(account.password);
    cy.get('[data-qa="login-button"]').click();

    cy.contains("a", "Logged in as Login Tester")
      .should("be.visible");
  });

  it("should validate logout after successful authentication", () => {
    const account = createTestAccount();

    cy.get('[data-qa="login-email"]').type(account.email);
    cy.get('[data-qa="login-password"]').type(account.password);
    cy.get('[data-qa="login-button"]').click();

    cy.contains("a", "Logged in as Login Tester")
      .should("be.visible");

    cy.contains("a", "Logout").click();

    cy.url().should("include", "/login");
    cy.get('[data-qa="login-button"]').should("be.visible");
  });
});
