const { defineConfig } = require("cypress");
const { initializeContainer, sleep } = require("./cypress/support/utils");

let SingletonConfig = null;

module.exports = defineConfig({
  projectId: "7929191-23fa-4724-ae83-7da6a71391ca",
  video: true,
  e2e: {
    setupNodeEvents(on) {
      on("task", {
        async initContainer() {
          if (SingletonConfig) return SingletonConfig.apiUrl;

          console.log("Initializing container...");

          const { container, apiUrl } = await initializeContainer();
          SingletonConfig = { containerRunning: container, apiUrl };

          await sleep(3500);
          console.log("Container started:", SingletonConfig.containerRunning.getId());
          return SingletonConfig.apiUrl;
        },
        async stopContainer() {
          if (SingletonConfig) {
            console.log("Stopping container...");

            await SingletonConfig.containerRunning.stop();

            console.log(
              "Container stopped:",
              SingletonConfig.containerRunning.getId()
            );

            SingletonConfig = null;
          }

          return null;
        },
      });
    },
  },
});
