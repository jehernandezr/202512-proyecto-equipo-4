## Cambios realizados a `monkey.js` y `smart-monkey.js`

Se implementó un proceso de **cold-start** en el script `monkey.js` y `smart-monkey.js` para asegurar que, al iniciar la ejecución de eventos aleatorios, el bot realice automáticamente el **inicio de sesión (login)** en Ghost y quede ubicado en el **Dashboard**.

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

## Ajustes realizados a `monkey.js` y `smart-monkey.js`

- **Prevención de fallos de sesión tras limpieza de cookies:**  
  Se implementó la función `loginGhost()` dentro de `reload()` para asegurar que el login se realice después de borrar las cookies y antes de iniciar los eventos aleatorios, garantizando que la sesión se reinicie correctamente.

- **Corrección del scroll aleatorio:**  
  Se utilizó `{ ensureScrollable: false }` en `cy.scrollTo()` para evitar errores en secciones donde no se permitía el desplazamiento.

- **Prevención de bloqueos por popups:**  
  Se implementó el uso de `win.onbeforeunload = null` dentro de `reload()` para evitar el popup de advertencia de cambios no guardados.

- **Manejo de elementos ocultos:**  
  Se agregó `{ force: true }` en acciones como `dblclick()` para tolerar elementos ocultos en el DOM.
