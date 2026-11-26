
describe("E-Commerce Website - Checkout Technical Testing", () => {

  const registerUser = () => {
    const email = `checkout${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;

    cy.visit("/login");

    cy.get('[data-qa="signup-name"]').type("Checkout Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.get('[data-qa="password"]').type("Test@12345");
    cy.get('[data-qa="days"]').select("10");
    cy.get('[data-qa="months"]').select("5");
    cy.get('[data-qa="years"]').select("2000");

    cy.get('[data-qa="first_name"]').type("Checkout");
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
    cy.contains("Logged in as").should("be.visible");
  };

  const goToCheckout = () => {
    registerUser();

    cy.visit("/products");

    cy.contains(".product-image-wrapper", "Blue Top")
      .should("be.visible")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible")
      .contains("Continue Shopping")
      .click();

    cy.visit("/view_cart");

    cy.contains("Proceed To Checkout")
      .should("be.visible")
      .click();

    cy.url().should("include", "/checkout");
  };

  it("should validate delivery address data", () => {
    goToCheckout();

    cy.get("#address_delivery").should("be.visible");
    cy.get("#address_delivery").should("contain", "Checkout");
    cy.get("#address_delivery").should("contain", "Tester");
  });

  it("should validate billing address data", () => {
    goToCheckout();

    cy.get("#address_invoice").should("be.visible");
    cy.get("#address_invoice").should("contain", "Checkout");
  });

  it("should validate order review section", () => {
    goToCheckout();

    cy.contains("Review Your Order").should("be.visible");
    cy.get("#cart_info").should("be.visible");
  });

  it("should validate product details in checkout", () => {
    goToCheckout();

    cy.get("#cart_info").should("contain", "Blue Top");
    cy.get(".cart_price").should("contain", "Rs. 500");
    cy.get(".cart_quantity").should("contain", "1");
  });

  it("should validate checkout product price", () => {
    goToCheckout();

    cy.get(".cart_price")
      .first()
      .invoke("text")
      .should("match", /Rs\.\s*\d+/);
  });

  it("should validate order message field availability", () => {
    goToCheckout();

    cy.get("textarea[name='message']").should("be.visible");
  });

  it("should validate order message input", () => {
    goToCheckout();

    cy.get("textarea[name='message']")
      .type("Please deliver my order carefully");

    cy.get("textarea[name='message']")
      .should("have.value", "Please deliver my order carefully");
  });

  it("should validate checkout address consistency", () => {
    goToCheckout();

    cy.get("#address_delivery").should("contain", "123 Test Street");
    cy.get("#address_invoice").should("contain", "123 Test Street");
  });

});
