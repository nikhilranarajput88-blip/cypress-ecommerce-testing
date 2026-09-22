describe("E-Commerce Website - Home Page", () => {

  it("should successfully load the homepage", () => {

    cy.visit("/");

    cy.title().should(
      "include",
      "Automation Exercise"
    );

  });

});