# Proyecto Base: Pruebas End to End con Cypress Version Release Candidate (rc)

Cypress es un framework moderno y fácil de usar para realizar pruebas E2E. Ofrece una interfaz intuitiva y herramientas integradas para depuración. Es ideal para pruebas en aplicaciones web modernas.

Este repositorio cuenta con la configuración base de Cypress para la automatización de pruebas E2E.

## Requisitos Básicos

- **Node.js** versión 18.x (recomendado para compatibilidad con Cypress 4.11)
- **npm** (instalador de paquetes de Node.js)
- * Tener Docker instalado y en ejecucion

## Instalación

### Dependencias

```json
"dependencies": {
    "cypress": "^14.2.0",
    "testcontainers": "^10.25.0"
  }
```


Desde la raíz del proyecto, instala todas las dependencias:

```bash
npm install
```

Luego, navega al subdirectorio de Cypress:

```bash
cd e2e/misw-4103-cypress-rc
```

## Ejecución de Pruebas

Puedes ejecutar las pruebas en modo headless o con interfaz gráfica del navegador:

- Para ejecutar las pruebas en modo headless:

    ```bash
    npx -w misw-4103-cypress-rc cypress run 
    ```

- Para ejecutar las pruebas con interfaz gráfica:

    ```bash
    npx -w misw-4103-cypress-rc cypress run --headed
    ```

## Configuración

1. **`cypress.config.js`**: Este archivo contiene la configuración principal de Cypress. En este caso, se define el `projectId` y la URL base para las pruebas:

    ```javascript
    const { defineConfig } = require("cypress");

    module.exports = defineConfig({
      projectId: '7929191-23fa-4724-ae83-7da6a71391ca',
      e2e: {
        ...
      },
    });
    ```

    - `projectId`: Identificador único del proyecto.


## Cambios realizados

- Se actualizó el archivo `cypress/support/e2e.js` para prevenir fallos innecesarios al cerrar automáticamente un diálogo modal dentro de la aplicación bajo prueba.
- Algunas acciones, como eliminar elementos, generan redirecciones o cierres de modales que pueden causar excepciones de tipo `TransitionAborted`, las cuales no representan errores funcionales.
- Para evitar que estas excepciones afecten negativamente la ejecución de los escenarios, se añadió el siguiente bloque de manejo global:

```js
Cypress.on('uncaught:exception', (err, runnable) => {
  if (err.message.includes('TransitionAborted')) {
    return false; 
  }
});
```

- Se ajusta el `cypress.config.js` para poder hacer uso de test containers y tener un clean start en algunos test.
```js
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
```
- La implementacion del uso de `testcontainers` la podrá ver en `cypress/support/utils.js`

- El modo de uso de esta feature es mediante `tasks` de cypress:
  ```js
  cy.task("initContainer").then((url) => {
      cy.log(`Container started with URL: ${url}`);
      Cypress.env("ghostUrl", url);
      adminRegisterPage = new AdminRegisterPage(url);
    });
  ```
- Tambien se hace uso de los fixtures para referenciar datos de mejor forma
    ```js
    cy.fixture("example.json").then((propertiesEnv) => {
      Cypress.env("propertiesEnv", propertiesEnv);
    });
    ```

- Se sobreescribió la carpeta predeterminada donde Cypress guarda las capturas de pantalla, permitiendo organizarlas por escenarios.
Se implementaron dos funciones auxiliares en `cypress/support/screenshot.js` :

  ```js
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
  ```
- Estas funciones permiten guardar capturas en rutas como manual-screenshots/e005/e005-stp1.png, facilitando el análisis paso a paso por escenario. Ejemplo de uso dentro de un it:

  ```js
  it("E001 - Crear un nuevo tag desde la vista de administración.", () => {
    setScenarioId("e001");
    initUser();
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    takeStepScreenshot("stp1");
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    takeStepScreenshot("stp2");
    // AND: I fill in the tag form with the name, color, slug, and description
    tagPage.fillTagForm(tagName, tagDesc);
    takeStepScreenshot("stp3");
    // AND: I click on the save button
    tagPage.save();
    takeStepScreenshot("stp4");
    // THEN: I should see the tag "Tag Cypress" in the list of tags
    tagPage.verifyTagExists(tagName);
    takeStepScreenshot("stp5");
  });
  ```

- Se agrega tambien un cambio en las rutas de las carpetas sobre el cypress.config.json ya que cuando este toma el screenshot lo guarda en una carpeta con nombre del spec
  ```js
    e2e: {
        setupNodeEvents(on,config) {
        ...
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
  }
  ```
