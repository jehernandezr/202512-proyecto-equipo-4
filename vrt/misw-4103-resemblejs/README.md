

# Proyecto Base: Pruebas Visual Regression Testing (VRT) con ResembleJS

[ResembleJS](https://github.com/rsmbl/Resemble.js/blob/master/README.md) es una biblioteca de código abierto para comparación visual de imágenes. Es usada en procesos de prueba de regresión visual automatizada, donde se desea detectar diferencias entre dos capturas de pantalla o imágenes.

## Caracteristicas Principles:
1. *Comparación visual a nivel de píxel*
Detecta cambios precisos entre dos imágenes, resaltando diferencias por color, brillo, transparencia o desplazamientos.
2. *Imagen de diferencia (diff)*
Genera automáticamente una imagen que resalta las diferencias encontradas.
3. *Métricas cuantitativas*
Devuelve un porcentaje de diferencia (misMatchPercentage), útil para automatizar decisiones.
4. *Opciones de comparación avanzadas*
	- Ignorar antialiasing (suavizado).
	- Ignorar diferencias de color.
	- Ignorar canal alfa (transparencia).
	- Escalar imágenes para ajustarlas si tienen diferentes tamaños.
5. *Soporte para múltiples entornos*
	- Puede usarse en el navegador o en Node.js.


## Detalles adicionales:

1. *Región personalizada:* 
Se pueden comparar solo partes específicas de las imágenes usando coordenadas.
2. *Output configurable:* Personalización del color de las diferencias, transparencia del dif, o formato de imagen resultante.
3. *Integración con herramientas de testing:* 
Muy utilizado junto con frameworks como Playwright, Puppeteer o Cypress para verificar visualmente cambios en interfaces.


## Requisitos Básicos

- Node.js (versión 20 o superior). Recomendamos utilizar la versión `lts/iron`.
- npm o yarn para la gestión de dependencias.

## Instalación

Instala las dependencias necesarias utilizando npm desde la raiz:

```bash
npm install
```

## Estructura del proyecto

```bash
/e2e/
  misw-4103-kraken-base/
        manual-screenshots/      # Capturas base
  misw-4103-kraken-rc/
        manual-screenshots/      # Capturas de comparación (RC)
/vrt/
  misw-4103-ressemblejs/
    index.js               	 # Script automatizado de generación
```


## Configuracion


- Primero se deben correr las pruebase de kraken tanto para la version BASE como para la version RELEASE CANDIDATE (rc)
```bash
npx -w misw-4103-kraken-rc  kraken-node run  
```

```bash
npx -w misw-4103-kraken-base  kraken-node run  
```

## Ejecución de Reporte


- Para generar el reporte con la generación de imágenes
  ```bash
  npm -w misw-4103-resemblejs run report
  ```

- Para abrir el report `index.html`
- ```bash
  npm -w misw-4103-resemblejs run openReport
  ```

