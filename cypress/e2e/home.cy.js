
describe("E-Commerce Website - Home Page Technical Testing", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should validate homepage document title", () => {
    cy.title().should("eq", "Automation Exercise");
  });

  it("should validate homepage slider component", () => {
    cy.get("#slider")
      .should("exist")
      .and("be.visible");
  });

  it("should validate category section structure", () => {
    cy.get(".category-products")
      .should("exist")
      .and("be.visible");

    cy.get("#accordian").should("exist");
  });

  it("should validate brand section structure", () => {
    cy.get(".brands_products")
      .should("exist")
      .and("be.visible");

    cy.get(".brands-name ul li")
      .should("have.length.greaterThan", 0);
  });

  it("should validate featured products section", () => {
    cy.get(".features_items")
      .should("exist")
      .and("be.visible");

    cy.get(".features_items .product-image-wrapper")
      .should("have.length.greaterThan", 0);
  });

  it("should validate product detail navigation links", () => {
    cy.get(".features_items .choose a[href*='product_details']")
      .should("have.length.greaterThan", 0);

    cy.get(".features_items .choose a[href*='product_details']")
      .first()
      .should("have.attr", "href")
      .and("include", "product_details");
  });

  it("should validate footer structure", () => {
    cy.get("#footer")
      .should("exist")
      .and("be.visible");

    cy.get("#footer").should("contain", "Subscription");
  });

  it("should validate subscription functionality", () => {
    const email = `home${Date.now()}@example.com`;

    cy.get("#susbscribe_email")
      .should("be.visible")
      .type(email);

    cy.get("#subscribe").click();

    cy.get(".alert-success")
      .should("be.visible")
      .and("contain", "successfully subscribed");
  });
});
