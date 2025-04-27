# Equipo de Trabajo

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villarreal   | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |

---


## Acuerdos del Equipo


### Estrategias para el grupo de estudio

1. **Metodología clara para cada reunión**  
   - **Lunes**:
     - Revisar entregables anteriores.
     - Dividir tareas en subtareas manejables.
     - Acordar avance para mitad de la semana.
   - **Mitad de semana (miércoles o jueves)**:
     - Revisión de avances puede ser via Slack, de ser necesario una llamada grupal.
   - **Fin de semana (sábado o domingo)**:
     - Cierre de tareas.
     - Ajustes finales y subida de entregables.

3. **Comunicación constante pero eficiente**
   - Grupo de Slack para dudas.
   - Acuerdos importantes documentados en la pestaña de trabajos del grupo de Slack del equipo.

4. **Visualización del progreso**
   - A través del repositorio de código en Github y a través de los documentos compartidos.

5. **Trabajo en subgrupos**
   - Para tareas complejas y para hacer revisión entre pares.

### Acuerdos de trabajo sugeridos

- **Asistencia**: Avisar con tiempo si no se puede asistir a una reunión.
- **Responsabilidad individual**: Cada miembro se encarga de sus tareas asignadas.
- **Feedback constructivo**: Dar retroalimentación de manera respetuosa y propositiva.
- **Uso de herramientas comunes**: Acordar una plataforma única para trabajo colaborativo.
- **Tiempo límite en reuniones**: Reuniones de máximo 120 minutos.
- **Celebrar logros**: Reconocer los avances y entregas exitosas.

---



## Información Adicional

- **Notas Importantes**:
  - La instalación de dependencias de `misw-4103-monkey` se realiza con:  
    ```bash
    npm install -w monkey cypress@4.11 --save-dev
    ```
  - La instalación de dependencias de `misw-4103-ripper` se realiza con:  
    ```bash
    npm install -w ripuppet
    ```
  - Para abrir Cypress desde el workspace `misw-4103-monkey`, usa:
     - Para ejecutar las dos pruebas `monkey.js` y `smart-monkey.js`
    ```bash
    npx --workspace=monkey cypress open
    ```
     - Para ejecutar `monkey.js` de manera individual y obtener video
    ```bash
    npx --workspace=monkey cypress run --spec "cypress/integration/monkey/monkey.js"
    ```
    - Para ejecutar `smart-monkey.js` de manera individual y obtener video
    ```bash
    npx --workspace=monkey cypress run --spec "cypress/integration/monkey/smart-monkey.js"
    ```
  - Para ejecutar `index.js` desde el workspace `ripuppet`, usa:  
      ```bash
      npm run start --workspace=ripuppet
      ```
  - Si al ejecutar `ripuppet` aparece un error sobre navegadores de Playwright, debes instalar los binarios ejecutando:  
     ```bash
     npx --workspace=ripuppet playwright install
     ```

   - Si al ejecutar `cypress` sobre arquitectura ARM (apple sillicon) aparece un error, se debe usar rosseta
     ```bash
      /usr/sbin/softwareupdate --install-rosetta --agree-to-license
     ``` 
  - y especificar la arquitectura x86 al momento de correr cypress
     ```bash
     arch -x86_64 npm --workspace=monkey run monkey
     ```
