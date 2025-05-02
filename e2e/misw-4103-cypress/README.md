# Proyecto Base: Pruebas End to End con Cypress

Cypress es un framework moderno y fácil de usar para realizar pruebas E2E. Ofrece una interfaz intuitiva y herramientas integradas para depuración. Es ideal para pruebas en aplicaciones web modernas.

Este repositorio cuenta con la configuración base de Cypress para la automatización de pruebas E2E.

## Requisitos Básicos

- **Node.js** versión 18.x (recomendado para compatibilidad con Cypress 4.11)
- **npm** (instalador de paquetes de Node.js)

## Instalación

Desde la raíz del proyecto, instala todas las dependencias:

```bash
npm install
```

Luego, navega al subdirectorio de Cypress:

```bash
cd e2e/misw-4103-cypress
```

## Ejecución de Pruebas

Puedes ejecutar las pruebas en modo headless o con interfaz gráfica del navegador:

- Para ejecutar las pruebas en modo headless:

    ```bash
    npm test
    ```

- Para ejecutar las pruebas con interfaz gráfica:

    ```bash
    npm run test:ui
    ```

## Configuración

1. **`cypress.config.js`**: Este archivo contiene la configuración principal de Cypress. En este caso, se define el `projectId` y la URL base para las pruebas:

    ```javascript
    const { defineConfig } = require("cypress");

    module.exports = defineConfig({
      projectId: '7929191-23fa-4724-ae83-7da6a71391ca',
      e2e: {
        baseUrl: 'https://angular-6-registration-login-example.stackblitz.io',
      },
    });
    ```

    - `projectId`: Identificador único del proyecto.
    - `baseUrl`: URL base de la aplicación bajo prueba.

Asegúrate de revisar y personalizar estas configuraciones según las necesidades de tu proyecto.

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