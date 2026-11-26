
describe("E-Commerce Website - Remove Cart Technical Testing", () => {
  const addProduct = () => {
    cy.visit("/products");

    cy.contains(".product-image-wrapper", "Blue Top")
      .should("be.visible")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible").should("be.visible");
    cy.get(".modal:visible .close-modal").click();
  };

  const openCart = () => {
    cy.visit("/view_cart");
    cy.get("#cart_info").should("exist");
  };

  it("should remove a single product from cart", () => {
    addProduct();
    openCart();

    cy.get(".cart_quantity_delete").should("have.length", 1);
    cy.get(".cart_quantity_delete").click();

    cy.get(".cart_quantity_delete").should("not.exist");
  });

  it("should remove the first product while preserving another product", () => {
    addProduct();

    cy.visit("/products");

    cy.contains(".product-image-wrapper", "Men Tshirt")
      .should("be.visible")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible").should("be.visible");
    cy.get(".modal:visible .close-modal").click();

    openCart();

    cy.get(".cart_quantity_delete").should("have.length", 2);
    cy.get(".cart_quantity_delete").first().click();

    cy.get(".cart_quantity_delete").should("have.length", 1);
    cy.get("#cart_info").should("contain", "Men Tshirt");
  });

  it("should remove all products from cart", () => {
    addProduct();

    cy.visit("/products");

    cy.contains(".product-image-wrapper", "Men Tshirt")
      .should("be.visible")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible").should("be.visible");
    cy.get(".modal:visible .close-modal").click();

    openCart();

    cy.get(".cart_quantity_delete").should("have.length", 2);

    cy.get(".cart_quantity_delete").first().click();
    cy.get(".cart_quantity_delete").should("have.length", 1);

    cy.get(".cart_quantity_delete").first().click();
    cy.get(".cart_quantity_delete").should("not.exist");
  });

  it("should verify removed product is absent from cart records", () => {
    addProduct();
    openCart();

    cy.get(".cart_quantity_delete").click();

    cy.get("#cart_info tbody tr")
      .should("not.exist");
  });

  it("should verify cart remains empty after refresh", () => {
    addProduct();
    openCart();

    cy.get(".cart_quantity_delete").click();
    cy.get(".cart_quantity_delete").should("not.exist");

    cy.reload({ timeout: 120000 });

    cy.get(".cart_quantity_delete").should("not.exist");
  });

  it("should verify cart can accept a new product after removal", () => {
    addProduct();
    openCart();

    cy.get(".cart_quantity_delete").click();
    cy.get(".cart_quantity_delete").should("not.exist");

    addProduct();
    openCart();

    cy.get("#cart_info tbody tr").should("have.length", 1);
    cy.get(".cart_description").should("contain", "Blue Top");
  });
});
