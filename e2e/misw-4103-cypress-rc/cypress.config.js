const { defineConfig } = require("cypress");
const { initializeContainer, sleep } = require("./cypress/support/utils");
const fs = require('fs')
const path = require('path')
const https = require('https')
const { faker } = require('@faker-js/faker');

let SingletonConfig = null;

module.exports = defineConfig({
  projectId: "7929191-23fa-4724-ae83-7da6a71391ca",
  video: true,
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        async initContainer() {
          if (SingletonConfig) return SingletonConfig.apiUrl;

          console.log("Initializing container...");

          const { container, apiUrl } = await initializeContainer();
          SingletonConfig = { containerRunning: container, apiUrl };

          await sleep(3500);
          console.log(
            "Container started:",
            SingletonConfig.containerRunning.getId()
          );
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

        downloadImage({ url, path }) {
          return new Promise((resolve, reject) => {
            const file = fs.createWriteStream(path);
            https.get(url, (res) => {
              res.pipe(file);
              file.on('finish', () => {
                file.close();
                resolve(true);
              });
            }).on('error', (err) => {
              fs.unlinkSync(path);
              reject(err.message);
            });
          });
        },

        createTextFile() {
          const fakeText = faker.lorem.paragraphs(2);
          const filePath = 'cypress/fixtures/fake-file.txt';
          fs.writeFileSync(filePath, fakeText);
          return null; 
        }
      });
      on("after:screenshot", (details) => {
        const oldPath = details.path;
        const newFilename = `${details.name}.png`;
        // config.screenshotsFolder defaults to "cypress/screenshots"
        const newPath = path.join(config.screenshotsFolder, newFilename);
        fs.mkdirSync(path.dirname(newPath), { recursive: true });
        return new Promise((resolve, reject) => {
          fs.rename(oldPath, newPath, (err) => {
            if (err) return reject(err);
            resolve({ path: newPath });
          });
        });
      });
    },
  },
});
