# Proyecto Base: VRT con BackstopJs

BackstopJs es un framework utilizado para realizar pruebas de regresión visual. Ofrece una interfaz intuitiva, al igual que posible integraciones con Playwright y Puppeteer.

Este repositorio cuenta con la configuración base de Backstop para la automatización de VRT para el proyecto del curso. Para mayor información, consultar la [documentación oficial](https://github.com/garris/BackstopJS) de la herramienta

## Requisitos Básicos

- Node.js (versión 18 o superior). Recomendamos utilizar la versión `lts/iron`.
- npm o yarn para la gestión de dependencias.

## Estructura del proyecto

```bash
/e2e/
  misw-4103-cypress-base/
    manual-screenshots/      # Capturas base
  misw-4103-cypress-rc/
    manual-screenshots/      # Capturas de comparación (RC)
/vrt/
  misw-4103-backstopjs/
    backstop-e4.js           # Script automatizado de generación
    backstop.json            # Archivo donde se generan los escenarios
    backstop_data/           # Carpeta generada con resultados y reportes
```

## Instalación y ejecución de pruebas

### Paso 1: Instala las dependencias necesarias utilizando npm (desde la raíz del proyecto):

```bash
npm install
```

### Paso 2: Generar archivo backstop.js con los escenarios automáticamente

```bash
npm -w misw-4103-backstopjs run generate
```

### Paso 3: Generar imágenes base de referencia 

```bash
npm -w misw-4103-backstopjs run reference
```

### Paso 4: Ejecutar la prueba 
```bash
npm -w misw-4103-backstopjs run test
```

### Paso 5: Abrir el reporte visual con comparaciones
```bash
npm -w misw-4103-backstopjs run open-report
```

## Configuración

1. **`backstop.js`**: Este archivo contiene la configuración principal de Backstop. En este caso, se define el `id`, las dimensiones (`vierports`), y los escenarios de prueba (`scenarios`):

    ```javascript
    id: "backstop",
    /** Actualice las dimensiones antes de ejecutar las pruebas de regresión */
    viewports: [
        {
        label: "browser",
        width: 1920,
        height: 1080,
        },
    ],
    scenarios: [],
    ...
    ```

2. **`backstop_scenarios.json`**: Archivo con la lista de escenarios de comparación para la regresión visual. **Importante**: deben implementar un script que genere la lista de escenarios 

