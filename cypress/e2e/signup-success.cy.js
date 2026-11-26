
describe("Signup Success Tests", () => {
  let userEmail;

  const createAccount = () => {
    cy.visit("/login");

    cy.get('[data-qa="signup-name"]').type("Signup Tester");
    cy.get('[data-qa="signup-email"]').type(userEmail);
    cy.get('[data-qa="signup-button"]').click();

    cy.url().should("include", "/signup");

    cy.get("#password").type("Test@12345");
    cy.get("#id_gender1").check();
    cy.get("#days").select("10");
    cy.get("#months").select("May");
    cy.get("#years").select("2000");

    cy.get("#first_name").type("Signup");
    cy.get("#last_name").type("Tester");
    cy.get("#company").type("Testing Company");
    cy.get("#address1").type("123 Test Street");
    cy.get("#country").select("India");
    cy.get("#state").type("Punjab");
    cy.get("#city").type("Mohali");
    cy.get("#zipcode").type("160055");
    cy.get("#mobile_number").type("9876543210");

    cy.get('[data-qa="create-account"]').click();
    cy.url().should("include", "/account_created");
  };

  const continueToHome = () => {
    cy.get('[data-qa="continue-button"]').click();
    cy.url().should("eq", "https://automationexercise.com/");
  };

  beforeEach(() => {
    userEmail = `signup${Date.now()}@example.com`;
    createAccount();
  });

  it("should display account created message", () => {
    cy.contains("Account Created!").should("be.visible");
  });

  it("should display continue button after account creation", () => {
    cy.get('[data-qa="continue-button"]').should("be.visible");
  });

  it("should navigate to homepage after continuing", () => {
    continueToHome();
  });

  it("should display logged in user after account creation", () => {
    continueToHome();
    cy.contains("a", "Logged in as").should("be.visible");
  });

  it("should display logout option", () => {
    continueToHome();
    cy.contains("a", "Logout").should("be.visible");
  });

  it("should maintain login after page refresh", () => {
    continueToHome();
    cy.reload();
    cy.contains("a", "Logged in as").should("be.visible");
  });

  it("should display delete account option", () => {
    continueToHome();
    cy.contains("a", "Delete Account").should("be.visible");
  });

  it("should delete the created account successfully", () => {
    continueToHome();
    cy.contains("a", "Delete Account").click();
    cy.contains("Account Deleted!").should("be.visible");
  });
});
