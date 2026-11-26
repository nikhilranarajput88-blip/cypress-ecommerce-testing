
describe("E-Commerce Website - Search Technical Testing", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("should validate product search input", () => {
    cy.get("#search_product")
      .should("be.visible")
      .and("have.attr", "placeholder");
  });

  it("should validate search button availability", () => {
    cy.get("#submit_search")
      .should("be.visible")
      .and("be.enabled");
  });

  it("should search for an existing product", () => {
    cy.get("#search_product").type("Blue Top");
    cy.get("#submit_search").click();

    cy.get(".features_items")
      .should("contain", "Blue Top");
  });

  it("should validate searched product records", () => {
    cy.get("#search_product").type("Blue Top");
    cy.get("#submit_search").click();

    cy.get(".features_items .product-image-wrapper")
      .should("have.length.greaterThan", 0);
  });

  it("should validate search results heading", () => {
    cy.get("#search_product").type("Blue Top");
    cy.get("#submit_search").click();

    cy.contains("h2", "Searched Products")
      .should("be.visible");
  });

  it("should search using a different product keyword", () => {
    cy.get("#search_product").type("Men Tshirt");
    cy.get("#submit_search").click();

    cy.get(".features_items")
      .should("contain", "Men Tshirt");
  });

  it("should validate product details links in search results", () => {
    cy.get("#search_product").type("Blue Top");
    cy.get("#submit_search").click();

    cy.get(".features_items a[href*='product_details']")
      .should("have.length.greaterThan", 0);
  });

  it("should validate no matching records for an unavailable keyword", () => {
    cy.get("#search_product").type("NoSuchProduct987654");
    cy.get("#submit_search").click();

    cy.contains("h2", "Searched Products")
      .should("be.visible");

    cy.get(".features_items .product-image-wrapper")
      .should("not.exist");
  });
});
