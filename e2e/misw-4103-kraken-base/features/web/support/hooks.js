const { After, Before } = require("@cucumber/cucumber");
const {
  promiseTimeout,
  initializeContainer,
  readPropertiesFile,
  sleep,
} = require("./utils");
const { WebClient } = require("kraken-node");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");

Before(async function () {
  this.propertiesEnv = readPropertiesFile();
  const { container, apiUrl } = await promiseTimeout(
    initializeContainer(),
    30,
    initializeContainer.name
  );

  this.container = container;
  this.apiUrl = apiUrl;

  const headless = {
    "goog:chromeOptions": {
      args: ["headless"],
    },
  };

  this.deviceClient = new WebClient("chrome", headless, this.userId);
  this.driver = await this.deviceClient.startKrakenForUserId(this.userId);
});

After(async function () {
  await this.deviceClient.stopKrakenForUserId(this.userId);

  await this.container.stop();
});

Before({ tags: "@requiresRegisterAndLogin" }, async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).setupAdminAccount(
    this.propertiesEnv.ADMIN_NAME,
    this.propertiesEnv.REGISTER_PAGE_SITE_NAME,
    this.propertiesEnv.USERNAME,
    this.propertiesEnv.PASSWORD
  );
});
