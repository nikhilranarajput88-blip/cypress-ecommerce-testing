
describe("E-Commerce Website - Place Order Testing", () => {
  const registerUser = () => {
    const email = `order${Date.now()}${Math.floor(Math.random() * 10000)}@example.com`;

    cy.visit("/login");
    cy.get('[data-qa="signup-name"]').type("Order Tester");
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.url().should("include", "/signup");

    cy.get("#password").type("Test@12345");
    cy.get("#id_gender1").check();
    cy.get("#days").select("10");
    cy.get("#months").select("May");
    cy.get("#years").select("2000");
    cy.get("#first_name").type("Order");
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
  };

  const openCheckout = () => {
    registerUser();

    cy.visit("/products");

    cy.contains(".product-image-wrapper", "Blue Top")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible").should("be.visible");
    cy.get(".modal:visible .close-modal").click();

    cy.visit("/view_cart");
    cy.contains("Proceed To Checkout").click();

    cy.url().should("include", "/checkout");
  };

  const enterPaymentDetails = () => {
    cy.get('[data-qa="name-on-card"]').type("Order Tester");
    cy.get('[data-qa="card-number"]').type("4111111111111111");
    cy.get('[data-qa="cvc"]').type("123");
    cy.get('[data-qa="expiry-month"]').type("12");
    cy.get('[data-qa="expiry-year"]').type("2030");
  };

  beforeEach(() => {
    openCheckout();
  });

  it("should validate delivery address", () => {
    cy.get("#address_delivery")
      .should("be.visible")
      .and("contain", "Order")
      .and("contain", "Tester");
  });

  it("should validate billing address", () => {
    cy.get("#address_invoice")
      .should("be.visible")
      .and("contain", "Order")
      .and("contain", "Tester");
  });

  it("should validate product information in order summary", () => {
    cy.get("#cart_info").should("contain", "Blue Top");
    cy.get(".cart_price").should("contain", "Rs. 500");
  });

  it("should validate order quantity", () => {
    cy.get(".cart_quantity").should("contain", "1");
  });

  it("should validate order total", () => {
    cy.get(".cart_total").should("contain", "Rs. 500");
  });

  it("should validate order comment input", () => {
    const message = "Please handle the order carefully";

    cy.get("#ordermsg textarea")
      .should("be.visible")
      .type(message)
      .should("have.value", message);
  });

  it("should validate payment form fields", () => {
    cy.contains("Place Order").click();

    cy.url().should("include", "/payment");

    cy.get('[data-qa="name-on-card"]').should("be.visible");
    cy.get('[data-qa="card-number"]').should("be.visible");
    cy.get('[data-qa="cvc"]').should("be.visible");
    cy.get('[data-qa="expiry-month"]').should("be.visible");
    cy.get('[data-qa="expiry-year"]').should("be.visible");
  });

  it("should complete order placement successfully", () => {
    cy.get("#ordermsg textarea")
      .type("Please handle the order carefully");

    cy.contains("Place Order").click();
    cy.url().should("include", "/payment");

    enterPaymentDetails();

    cy.get('[data-qa="pay-button"]').click();

    cy.get('[data-qa="order-placed"]', { timeout: 30000 })
      .should("be.visible");

    cy.contains("Congratulations! Your order has been confirmed!")
      .should("be.visible");
  });
});
