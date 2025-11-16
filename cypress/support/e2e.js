// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands' 
import 'cypress-mochawesome-reporter/register';


//Disable XHR and Fetch logs
// Completely hide XHR and fetch logs from Cypress runner UI
const origLog = Cypress.log;

Cypress.log = function (options, ...args) {
  if (
    options &&
    (options.displayName === 'xhr' || options.displayName === 'fetch')
  ) {
    return;  // skip XHR/fetch logs
  }
  return origLog(options, ...args);
};

