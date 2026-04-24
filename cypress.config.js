const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({
    e2e: {
        baseUrl: 'https://the-internet.herokuapp.com',
        specPattern: 'cypress/e2e/features/**/*.feature',
        supportFile: 'cypress/support/commands.js',
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 60000,
        numTestsKeptInMemory: 1,
         blockHosts: ['*.optimizely.com', 'log.optimizely.com'],
        video: true,
        screenshotOnRunFailure: true,
        screenshotsFolder: 'cypress/reports/screenshots',
        videosFolder: 'cypress/reports/videos',

        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(on, config);
            on('file:preprocessor',
                createBundler({
                    plugins: [createEsbuildPlugin.default(config)]
                })
            );
            return config;
        }
    },
    env: {
        // Credentials for Form Authentication tests
        valid_username: 'tomsmith',
        valid_password: 'SuperSecretPassword!',
        invalid_username: 'wronguser',
        invalid_password: 'wrongpassword'
    }
});
