const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultCommandTimeout: 10000,
  pageLoadTimeout: 120000,

  e2e: {
    baseUrl: "https://automationexercise.com",

    setupNodeEvents(on, config) {
      return config;
    },
  },
});