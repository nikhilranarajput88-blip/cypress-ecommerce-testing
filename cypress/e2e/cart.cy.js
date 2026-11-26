
describe("E-Commerce Website - Cart Technical Testing", () => {
  const addProduct = (productName) => {
    cy.visit("/products");

    cy.contains(".product-image-wrapper", productName)
      .should("be.visible")
      .within(() => {
        cy.contains("Add to cart").click();
      });

    cy.get(".modal:visible", { timeout: 10000 })
      .should("be.visible")
      .within(() => {
        cy.get(".close-modal")
          .should("be.visible")
          .click();
      });
  };

  const openCart = () => {
    cy.visit("/view_cart");
    cy.get("#cart_info").should("exist");
  };

  it("should validate cart item data integrity", () => {
    addProduct("Blue Top");
    openCart();

    cy.get("#cart_info tbody tr").should("have.length", 1);
    cy.get(".cart_description").should("contain", "Blue Top");
    cy.get(".cart_price").should("contain", "Rs. 500");
    cy.get(".cart_quantity").should("contain", "1");
  });

  it("should validate product price format", () => {
    addProduct("Blue Top");
    openCart();

    cy.get(".cart_price")
      .first()
      .invoke("text")
      .then((price) => {
        expect(price.trim()).to.match(/^Rs\.\s*\d+$/);
      });
  });

  it("should validate default product quantity", () => {
    addProduct("Blue Top");
    openCart();

    cy.get(".cart_quantity")
      .first()
      .should("contain", "1");
  });

  it("should validate cart line total calculation", () => {
    addProduct("Blue Top");
    openCart();

    cy.get(".cart_price").first().invoke("text").then((price) => {
      cy.get(".cart_quantity").first().invoke("text").then((quantity) => {
        cy.get(".cart_total").first().invoke("text").then((total) => {
          const priceValue = Number(price.replace(/[^\d.]/g, ""));
          const quantityValue = Number(quantity.trim());
          const totalValue = Number(total.replace(/[^\d.]/g, ""));

          expect(totalValue).to.equal(priceValue * quantityValue);
        });
      });
    });
  });

  it("should validate multiple cart item records", () => {
    addProduct("Blue Top");
    addProduct("Men Tshirt");
    openCart();

    cy.get("#cart_info tbody tr").should("have.length", 2);
  });

  it("should validate product description links", () => {
    addProduct("Blue Top");
    openCart();

    cy.get(".cart_description a")
      .first()
      .should("have.attr", "href")
      .and("include", "product_details");
  });

  it("should remove an individual cart item", () => {
    addProduct("Blue Top");
    addProduct("Men Tshirt");
    openCart();

    cy.get(".cart_quantity_delete").should("have.length", 2);

    cy.get(".cart_quantity_delete").first().click();

    cy.get("#cart_info tbody tr").should("have.length", 1);
  });

  it("should remove all items from the cart", () => {
    addProduct("Blue Top");
    addProduct("Men Tshirt");
    openCart();

    cy.get(".cart_quantity_delete").should("have.length", 2);

    cy.get(".cart_quantity_delete").first().click();
    cy.get(".cart_quantity_delete").should("have.length", 1);

    cy.get(".cart_quantity_delete").first().click();

    cy.get(".cart_quantity_delete").should("not.exist");
    cy.get(".cart_description a").should("not.exist");
  });

  it("should preserve cart data after page refresh", () => {
    addProduct("Blue Top");
    openCart();

    cy.get("#cart_info").should("contain", "Blue Top");

    cy.reload({ timeout: 120000 });

    cy.get("#cart_info", { timeout: 30000 })
      .should("contain", "Blue Top");

    cy.get(".cart_quantity").should("contain", "1");
  });

  it("should maintain quantity consistency across cart records", () => {
    addProduct("Blue Top");
    addProduct("Men Tshirt");
    openCart();

    cy.get(".cart_quantity").should("have.length", 2);

    cy.get(".cart_quantity").each(($quantity) => {
      cy.wrap($quantity).should("contain", "1");
    });
  });
});
