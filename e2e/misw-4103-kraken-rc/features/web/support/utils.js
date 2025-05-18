const { GenericContainer,  } = require("testcontainers");
const fs = require("fs");

const promiseTimeout = (promise, seconds, funcName) => {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      reject(
        new Error(
          `Operation timed out after ${seconds} seconds. Could not finish ${funcName} `
        )
      );
    }, seconds * 1000);
  });
  return Promise.race([promise, timeout]);
};

const sleep = (ms) =>
  Promise.resolve().then(
    () => new Promise((resolve) => setTimeout(resolve, ms))
  );

const randomString = (length) => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }
  return result;
}

const initializeContainerOld = async function () {
  let container;
  let apiUrl;
  try {
    const port = 2368;
    randomPort = Math.floor(Math.random() * (65535 - 1024 + 1)) + 1024;
    container = await new GenericContainer("ghost:5.115.0")
      .withExposedPorts(...[{ container: port, host: randomPort }])
      .withName(`${randomString(10)}-ghost`)
      .withEnvironment({
        NODE_ENV: "development",
        url: `http://localhost:${randomPort}`,
      })
      .start();

    const host = container.getHost();

    await sleep(3500);
    apiUrl = `http://${host}:${randomPort}`;
  } catch (error) {
    console.error("Error initializing container:", error);
    throw error;
  }

  return {container, apiUrl};
};

// Used in scenarios where Ghost did not initialize correctly (possibly stuck in maintenance mode).
const initializeContainer = async function () {
  let container;
  let apiUrl;

  try {
    const port = 2368;
    const randomPort = Math.floor(Math.random() * (65535 - 1024 + 1)) + 1024;

    container = await new GenericContainer("ghost:5.115.0")
      .withExposedPorts(...[{ container: port, host: randomPort }])
      .withTmpFs({ "/var/lib/ghost/content": "rw" })
      .withName(`${randomString(10)}-ghost`)
      .withEnvironment({
        NODE_ENV: "development",
        url: `http://localhost:${randomPort}`,
      })
      .start();

    const host = container.getHost();
    apiUrl = `http://${host}:${randomPort}`;

    let retries = 0;
    while (retries < 20) {
      try {
        const res = await fetch(apiUrl);
        const html = await res.text();
        if (!html.includes("We’ll be right back.")) {
          break;
        }
      } catch (e) {
      }
      await sleep(1000);
      retries++;
    }

    if (retries === 20) {
      throw new Error("Ghost did not initialize correctly (possibly stuck in maintenance mode).");
    }

  } catch (error) {
    console.error("Error initializing container:", error);
    if (container) await container.stop();
    throw error;
  }

  return { container, apiUrl };
};

const readPropertiesFile = () => {
  const workingDir = process.cwd();

  const filePath = `${workingDir}/properties.json`;

  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Could not read properties file, File not found: ${filePath}`
    );
  }

  const file = fs.readFileSync(filePath, "utf8");
  const properties = JSON.parse(file);

  if (!properties) {
    throw new Error(
      `Could not read properties file, File is empty: ${filePath}`
    );
  }

  return properties;
};

module.exports = {
  promiseTimeout,
  initializeContainer,
  sleep,
  readPropertiesFile,
  randomString,
};
