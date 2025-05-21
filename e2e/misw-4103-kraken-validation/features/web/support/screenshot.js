const fs = require("fs");
const path = require("path");

const stepCounters = {};

async function takeScreenshot(world) {
  const scenarioId = world.scenarioId;
  if (!stepCounters[scenarioId]) {
    stepCounters[scenarioId] = 1;
  }

  const stepNumber = stepCounters[scenarioId]++;
  const dir = `manual-screenshots/${scenarioId}`;
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filePath = `${dir}/${scenarioId}-stp${stepNumber}.png`;
  await world.driver.saveScreenshot(filePath);
}

module.exports = { takeScreenshot };
