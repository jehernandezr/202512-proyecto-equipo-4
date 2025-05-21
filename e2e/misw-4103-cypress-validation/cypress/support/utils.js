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
};

const initializeContainer = async function () {
  const { GenericContainer } = require("testcontainers");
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

    apiUrl = `http://${host}:${randomPort}`;
  } catch (error) {
    console.error("Error initializing container:", error);
    throw error;
  }

  return { container, apiUrl };
};

module.exports = {
  promiseTimeout,
  initializeContainer,
  sleep,
};
