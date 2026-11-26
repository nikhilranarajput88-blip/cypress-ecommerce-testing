
describe("E-Commerce Website - Products Technical Testing", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("should validate products page title", () => {
    cy.title().should("eq", "Automation Exercise - All Products");
  });

  it("should validate products section", () => {
    cy.get(".features_items").should("be.visible");
  });

  it("should validate product listing records", () => {
    cy.get(".features_items .product-image-wrapper")
      .should("have.length.greaterThan", 0);
  });

  it("should validate product names", () => {
    cy.get(".features_items .productinfo p")
      .should("have.length.greaterThan", 0);
  });

  it("should validate product prices", () => {
    cy.get(".features_items .productinfo h2")
      .each(($price) => {
        expect($price.text()).to.match(/Rs\.\s*\d+/);
      });
  });

  it("should validate product images", () => {
    cy.get(".features_items .productinfo img")
      .each(($image) => {
        cy.wrap($image).should("have.attr", "src");
      });
  });

  it("should validate product detail links", () => {
    cy.get(".features_items a[href*='product_details']")
      .should("have.length.greaterThan", 0);
  });

  it("should open product detail page", () => {
    cy.get(".features_items a[href*='product_details']")
      .first()
      .invoke("attr", "href")
      .then((href) => {
        cy.visit(href);
        cy.url().should("include", "/product_details/");
        cy.get(".product-information").should("be.visible");
      });
  });

  it("should validate product information section", () => {
    cy.get(".features_items a[href*='product_details']")
      .first()
      .invoke("attr", "href")
      .then((href) => {
        cy.visit(href);
        cy.get(".product-information").should("be.visible");
        cy.get(".product-information h2").should("not.be.empty");
      });
  });

  it("should validate product category section", () => {
    cy.get(".category-products")
      .should("be.visible");

    cy.get("#accordian .panel")
      .should("have.length.greaterThan", 0);
  });

  it("should validate brand listing section", () => {
    cy.get(".brands_products").should("be.visible");
    cy.get(".brands-name ul li")
      .should("have.length.greaterThan", 0);
  });

  it("should validate product quantity input", () => {
    cy.get(".features_items a[href*='product_details']")
      .first()
      .invoke("attr", "href")
      .then((href) => {
        cy.visit(href);
        cy.get("#quantity")
          .should("be.visible")
          .and("have.value", "1");
      });
  });

  it("should validate add to cart button", () => {
    cy.get(".features_items .product-image-wrapper")
      .first()
      .within(() => {
        cy.contains("Add to cart")
          .should("be.visible");
      });
  });

  it("should validate product search field on products page", () => {
    cy.get("#search_product")
      .should("be.visible")
      .and("have.attr", "placeholder");
  });
});
