# Proyecto: Pruebas End to End con Kraken Version Release Candidate (rc)

## ¿Qué es Kraken-Node?

Kraken es un framework moderno y fácil de usar para realizar pruebas E2E (End-to-End). Ofrece una interfaz intuitiva y herramientas integradas para depuración, lo que lo hace ideal para pruebas en aplicaciones web modernas. Este repositorio cuenta con la configuración base de Kraken para la automatización de pruebas E2E.

[Kraken-Node](https://www.npmjs.com/package/kraken-node) es una herramienta diseñada para facilitar la creación y ejecución de pruebas E2E. Utiliza una arquitectura basada en escenarios definidos en Gherkin y ejecutados con Cucumber.js. Esto permite a los equipos de desarrollo y pruebas trabajar de manera colaborativa en la definición de casos de prueba.

### Características principales:

- **Soporte para múltiples navegadores**: Ejecuta pruebas en Chrome, Firefox, y más.
- **Modo headless**: Ideal para integraciones en pipelines de CI/CD.
- **Integración con Gherkin**: Define escenarios de prueba en un lenguaje legible por humanos.
- **Depuración sencilla**: Herramientas integradas para identificar y resolver problemas rápidamente.

### Configuración adicional

1. **Definir escenarios de prueba**: Los escenarios deben ser escritos en el directorio `features` utilizando el formato Gherkin.
2. **Actualizar credenciales**: Modifica el archivo `properties.json` con las credenciales específicas de tu aplicación.

Este proyecto está diseñado para estudiantes de maestría que buscan aprender y aplicar pruebas automatizadas en proyectos reales. ¡Explora, experimenta y automatiza con Kraken!

## Requisitos Básicos

- **Node.js** (versión 20 o superior). Recomendamos utilizar la versión `lts/iron`.
- **npm** o **yarn** para la gestión de dependencias.
- * Tener instalado docker y en ejecucion.

## Configuración

El archivo `package.json` incluye la configuración básica para ejecutar pruebas con Kraken. A continuación, se detalla su contenido relevante:

```json
"scripts": {
    "test": "npx kraken-node run"
},
"dependencies": {
    "chai": "^5.2.0",
    "kraken-node": "^1.0.24",
    "fs-extra": "^11.3.0"
}
"devDependencies": {
    "testcontainers": "^10.25.0"
  }
```
Se agrega dependencia `testcontainers` para poder hacer ejecuciones limpias sobre ghost, generando un contenedor nuevo por prueba y haciendo el flujo completo de setup automaticamente para los casos que lo requieren.

Además, el archivo `properties.json` contiene las credenciales necesarias para las pruebas automatizadas. Este archivo debe ser configurado con los valores adecuados para tu entorno:

```json
{
  "ADMIN_NAME": "Krakenit Misw",
  "USERNAME": "equipo-4@email.com",
  "PASSWORD": "Uniandes123.",
  "TITLE_NEW_POST": "Title New Post [test]",
  "TITLE_DRAFT_POST": "Title Draft Post [test]",
  "TITLE_DELETE_PUBLISHED_POST": "Title Delete Published Post [test]",
  "TITLE_DELETE_DRAFT_POST": "Title Delete Draft Post [test]",
  "TITLE_EDIT_PUBLISHED_POST": "Title Edit Published Post [test]",
  "BODY_TEXT_POST": "Body Text Post [test] ",
  "BODY_EDIT_TEXT_POST": "Body Edit Text Post [test] ",
  "REGISTER_PAGE_SITE_NAME": "Ghosting MISW Site",
  "MEMBER_NAME": "KrakenitAlpha Member",
  "MEMBER_EMAIL": "krakenitalpha@yopmail.com",
  "MEMBER_NAME_EDITED": "KrakenitBeta Member Edited",
  "MEMBER_NAME_2": "KrakenitBeta Member",
  "MEMBER_EMAIL_2": "krakenitbeta@yopmail.com",
  "PAGES_URL": "http://localhost:2368/ghost/#/pages",
  "PUBLISHED_PAGES_URL": "http://localhost:2368/ghost/#/pages?type=published",
  "SCHEDULED_PAGES_URL": "http://localhost:2368/ghost/#/pages?type=scheduled",
  "DRAFT_PAGE_TITLE": "Draft Page Title",
  "PUBLISHED_PAGE_TITLE": "Published Page Title",
  "SCHEDULED_PAGE_TITLE": "Scheduled Page Title"
}
```
## Instalación

Desde la raíz del proyecto, instala todas las dependencias necesarias:

```bash
npm install
```

## Luego navega al subdirectorio de Kraken:

```bash
cd e2e/misw-4103-kraken-rc
```


## Ejecución de Pruebas

Para ejecutar todos los escenarios definidos en la carpeta features/:

```bash
npx kraken-node run
```

### Cambios realizados

A grandes rasgos se hace uso de test containers para el clean start de cada prueba.
Se agrega la implementacion para la generacion de testContainers dentro del Before del archivo hooks.
```js
  this.propertiesEnv = readPropertiesFile();
  const { container, apiUrl } = await promiseTimeout(
    initializeContainer(),
    30,
    initializeContainer.name
  );
```
En el archivo `support/utils.js` encontraran la implementacion de las funciones usadas en el hook Before para la creacion del testContainer.


Se agrega el siguiente hook `requiresRegisterAndLogin` para poder preparar el escenario para los test que requieren un admin ya loggeado.
```js
Before({ tags: "@requiresRegisterAndLogin" }, async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).setupAdminAccount(
    this.propertiesEnv.ADMIN_NAME,
    this.propertiesEnv.REGISTER_PAGE_SITE_NAME,
    this.propertiesEnv.USERNAME,
    this.propertiesEnv.PASSWORD
  );
});
```

## Toma de capturas:

Se implementó una funcionalidad para organizar las capturas de pantalla por escenario, similar a la usada en Cypress.
Esto permite registrar paso a paso la ejecución de cada escenario de prueba en una estructura clara como `manual-screenshots/e001/e001-stp1.png`, `e001-stp2.png`, etc.

Para ello, primero se debe establecer el ID del escenario. (Se agregó el paso en `step.js`):

```js
Given("I set the screenshot id to {string}", function (id) {
  this.scenarioId = id.toLowerCase();
});
```

En el archivo `support/screenshot.js` se implementó la lógica para numerar y guardar capturas por escenario.
En los pasos definidos (por ejemplo, en tagSteps.js) se invoca takeScreenshot(this) para registrar la evidencia visual después de cada acción relevante:

```js
When("I click on the tags menu", async function () {
  await new TagPage(this.driver).goToTagsMenu();
  await takeScreenshot(this);
});
```

Ejemplo en un escenario .feature

```gherkin
@user1 @web @requiresRegisterAndLogin
Scenario: E001 - Crear un nuevo tag desde la vista de administración.
  Given I navigate to page as loged admin

  And I set the screenshot id to "e001"
  
  And I wait for 2 seconds
  When I click on the tags menu
```