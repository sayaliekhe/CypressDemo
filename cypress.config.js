const { defineConfig } = require("cypress");

module.exports = defineConfig({
  watchForFileChanges:false,
  reporter: "cypress-mochawesome-reporter",
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      // disable all XHR/fetch logs
      on("before:browser:launch", () => {
        config.env.HIDE_XHR = true;
      });

      return config;
    }
  }
});
