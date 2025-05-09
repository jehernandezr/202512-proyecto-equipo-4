let currentScenarioId = '';

export function setScenarioId(id) {
  currentScenarioId = id;
}

export function takeStepScreenshot(stepName) {
  if (!currentScenarioId) {
    throw new Error('Scenario ID not set. Call setScenarioId("e001") before taking screenshots.');
  }
  const path = `manual-screenshots/${currentScenarioId}/${currentScenarioId}-${stepName}`;
  cy.screenshot(path);
}
