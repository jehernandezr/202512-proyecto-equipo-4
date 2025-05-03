# Pruebas de Reconocimiento

Las pruebas de reconocimiento son un tipo de prueba de naturaleza exploratoria que buscan identificar defectos en una aplicación sin seguir un conjunto predefinido de casos de prueba. Estas pruebas se enfocan en evaluar el comportamiento general del sistema y su capacidad para manejar escenarios inesperados.


### Tipos de Pruebas de Reconocimiento

- **Monkey Testing**: Este enfoque implica realizar interacciones aleatorias con la aplicación, como si un "mono" estuviera usándola. El objetivo es descubrir errores impredecibles o fallos que no se detectan con pruebas estructuradas. Es útil para evaluar la estabilidad y robustez del sistema.

- **GUI Ripping**: Este método se centra en analizar automáticamente la interfaz gráfica de usuario (GUI) de la aplicación. Se exploran las ventanas, menús y elementos interactivos para generar un modelo del sistema y detectar posibles problemas en la navegación o en la interacción con los componentes de la interfaz.

Ambos enfoques son complementarios y ayudan a garantizar que la aplicación sea resistente y funcional en escenarios reales y no planificados.


## Configuración

El archivo `setup_reconocimiento.yml` es un flujo de trabajo de GitHub Actions diseñado para configurar automáticamente las herramientas necesarias para las pruebas de reconocimiento.

Pasos para usarlo:

1. Diríjase al repositorio en GitHub.
2. Seleccione la pestaña _Actions_. Una vez la página haya cargado, encontrará un flujo llamado "Setup Herramientas Reconocimiento", el cual debe seleccionar.
3. Abra el dropdown _Run Workflow_ (ver imagen) y oprima el botón para ejecutar el flujo
![Screenshot 2025-03-31 at 6 43 59 PM](https://github.com/user-attachments/assets/0a50a966-1b96-4ff3-94d8-89bb0a6992b2)
4. Una vez el flujo termine su ejecución, podrá ver los resultados en la lista. Del mismo modo, el repositorio deberá tener un nuevo commit con el módulo de las herramientas.
![Screenshot 2025-03-31 at 7 43 25 PM](https://github.com/user-attachments/assets/a34a06c2-1fa0-43e1-847d-fbd86157eafb)

Este flujo descarga el módulo _base_ de la herramienta que haya seleccionado en su repositorio, y actualiza el `package.json` para incluir scripts de ejecución. Una vez la ejecución haya finalizado, debe utilizar el comando `git pull` en su ambiente local para que los cambios se vean reflejados

> [!IMPORTANT]
> La configuración solamente descarga el módulo _base_ de la herramienta, pero no instala las dependencias ni librerias de manera local. Una vez haya utilizado el comando `git pull` usted deberá hacer la instalación de dependencias.


### Requisitos Básicos

- Node.js (versión 20 o superior). Recomendamos utilizar la versión `lts/iron`
- npm o yarn para la gestión de dependencias

### Instalación de Dependencias

Antes de ejecutar las pruebas, deben instalar todas las dependencias necesarias. Para ello, dirígase al README de la raíz del repositorio y revise la sección "_Cómo Contribuir_".

## Cambios realizados a `monkey.js` y `smart-monkey.js`

Se implementó un proceso de **cold-start** en las pruebas `monkey.js` y `smart-monkey.js` para asegurar que, al iniciar la ejecución de eventos aleatorios, se realice automáticamente el **inicio de sesión** en Ghost y se quede ubicado en el **Dashboard**.

Esto garantiza que la exploración aleatoria comience en el punto correcto, evitando inconsistencias causadas por sesiones expiradas o navegación previa.

Se agregó la función `loginGhost()` para realizar el login automático:
```javascript
function loginGhost() {
    cy.visit('http://localhost:2368/ghost/#/signin');
    cy.get('input[name="identification"]').type('equipo-4@email.com');
    cy.get('input[name="password"]').type('Uniandes123.');
    cy.get('button.login').click();
    cy.wait(2000);
}
```
Esta función es invocada:
- Al iniciar las pruebas `monkey.js`y `smart-monkey.js`.
- Después de limpiar las cookies con `clearCookies()` para el reincio de sesión.

## Ajustes realizados a `monkey`

- **Prevención de fallos de sesión tras limpieza de cookies:**  
  Se implementó la función `loginGhost()` dentro de `reload()` para asegurar que el login se realice después de borrar las cookies y antes de iniciar los eventos aleatorios, garantizando que la sesión se reinicie correctamente.

- **Corrección del scroll aleatorio:**  
  Se utilizó `{ ensureScrollable: false }` en `cy.scrollTo()` para evitar errores en secciones donde no se permitía el desplazamiento.

- **Prevención de bloqueos por popups:**  
  Se implementó el uso de `win.onbeforeunload = null` dentro de `reload()` para evitar el popup de advertencia de cambios no guardados.

- **Manejo de elementos ocultos:**  
  Se agregó `{ force: true }` en acciones como `dblclick()` para tolerar elementos ocultos en el DOM.

### Ejecución de la herramienta

Para ejecutar el Ripper (`ripuppet`) se debe seguir el siguiente procedimiento (desde la raíz):

- Instalar las dependencias del workspace `ripuppet`:

```
npm install -w ripuppet
```
- Si al ejecutar aparece un error relacionado con los navegadores de Playwright, es necesario instalar los binarios correspondientes:

```
npx --workspace=ripuppet playwright install
```

- Ejecutar la herramienta Ripper:

```
npm run start --workspace=ripuppet
```

### Ajustes realizados a `ripper`

Se implementó un proceso de cold-start para que, al iniciar la exploración, el bot realice automáticamente el login en el panel de entrada de Ghost y quede ubicado en el Dashboard.  
Esto asegura que la exploración comience en el punto de entrada esperado, evitando inconsistencias por páginas previas al login.

```
await page.goto(`${baseUrl}/#/signin`, { waitUntil: 'networkidle' });

await page.waitForSelector('input[name="identification"]', { timeout: 10000 });

await page.fill('input[name="identification"]', 'equipo-4@email.com');
await page.fill('input[name="password"]', 'Uniandes123.');

await Promise.all([
page.waitForNavigation({ waitUntil: 'networkidle' }),
page.click('button.login')
]);
await recursiveExploration(page, baseUrl, 0, -1); 
```

Adicionalmente, se implementó un filtro en el Ripper para restringir la exploración únicamente a enlaces dentro de la URL base (localhost).
Esto evita que el bot navegue hacia páginas externas como documentación, foros o integraciones de Ghost, y mantiene el recorrido enfocado exclusivamente en nuestra instancia local de Ghost Admin.

Antes estaba como 

```
const stories = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a'));
    const links = anchors.map(anchor => anchor.href);
    const webLinks = links.filter(link => link.toString().includes('http'));
    return uniqueLinks = [...new Set(webLinks)];
});

return stories;
```

Esto se pasó a 

```
const stories = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a'));
    return anchors.map(a => a.href);
});

const internalLinks = [...new Set(stories)].filter(link => link.startsWith(baseUrl));
return internalLinks;
```
