# Equipo de Trabajo

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villarreal   | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |

---


## Acuerdos del Equipo

> [!NOTE]
> Esta sección debe contener los acuerdos de equipo para el desarrollo del proyecto. Estos serán utilizados en caso de recibir solicitudes de calificación individual, separación de integrantes, entre otros.

1. (Ejemplo) **Comunicación**: Definir los canales principales de comunicación (ejemplo: WhatsApp, Slack, correo electrónico).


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
    ```bash
    npx --workspace=monkey cypress open
    ```
  - Para ejecutar `index.js` desde el workspace `ripuppet`, usa:  
    ```bash
    npm run start --workspace=ripuppet
    ```
  - Si al ejecutar `ripuppet` aparece un error sobre navegadores de Playwright, debes instalar los binarios ejecutando:  
    ```bash
    npx --workspace=ripuppet playwright install
    ```
