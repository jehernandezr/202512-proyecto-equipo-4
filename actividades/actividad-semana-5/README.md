# Informe de Actividad - Semana 5

> [!CAUTION]
> **Importante:** Recuerden que las entregas deben ser autocontenidas, es decir, solamente se calificará el contenido que se incluido en el repositorio del equipo. En caso de tener archivos multimedia, utilicen un gestor de contenidos (_Google Drive, YouTube, etc._) donde se evidencie la última fecha de edición y agreguen los enlaces al informe.

## Participantes

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villarreal   | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |


## Enlaces y Referencias
- Link Cypress Evidencias [Link](https://uniandes-my.sharepoint.com/:f:/g/personal/d_rojasb_uniandes_edu_co/Es-tvkXnwjRCrtseNvHrn38BNHJm6pZycKBGR8DExt-ZRQ?e=6BlxMz)
- Link Kraken Evidencias [Link](https://uniandes-my.sharepoint.com/:f:/g/personal/d_rojasb_uniandes_edu_co/EhU7bz6OIfFGqWcMyrw9JsEBpF0ENtxBHVnjCfnYy04DKQ)

---

## Informe Actividades

| ID    | Actividad                                                       | Descripción                                                                                                 |
|-------|-----------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| A001  | Aprendizaje Cypress                                             | Estudio y configuración de Cypress para automatizar pruebas end-to-end en aplicaciones web.                  |
| A002  | Aprendizaje Kraken con Gherkin y Cucumber                       | Familiarización con Kraken y creación de escenarios en lenguaje Gherkin usando Cucumber.                    |
| A003  | Selección de Features a probar                                  | Identificación y priorización de las funcionalidades críticas a cubrir en las pruebas automatizadas.        |
| A004  | Entendimiento de Testcontainers                                  | Análisis de Testcontainers para gestionar dependencias de base de datos y otros servicios en contenedores.  |
| A005  | Entendimiento de Hooks en Cucumber                              | Profundización en los hooks (Before, After, etc.) de Cucumber para preparar y limpiar el entorno de pruebas.|
| A006  | Distribución de Features a probar                               | Asignación de features entre miembros del equipo y definición de responsables para cada conjunto de pruebas.|
| A007  | Implementación de Testcontainers para Kraken y Cypress          | Integración de Testcontainers en los proyectos de Kraken y Cypress para entornos de prueba reproducibles.    |
| A008  | Implementación de escenarios de pruebas para cada funcionalidad | Desarrollo de scripts de prueba detallados que cubren cada feature seleccionada.                            |
| A009  | Recolección de evidencias de las pruebas                        | Captura de pantalla y o videsos generados durante la ejecución de pruebas.                 |
| A010  | Análisis de pros y contras                                      | Evaluación de ventajas y desventajas de las herramientas y enfoques utilizados durante el proceso.          |
| A011  | Documentación de la actividad                                   | Creación de documentación interna y actualización del repositorio con guías de uso y resultados obtenidos. |

### Listado de Funcionalidades

| ID    | Funcionalidad       | Descripción                                                     |
|-------|---------------------|-----------------------------------------------------------------|
| F001  | Gestión de Tags     | Permite al administrador crear, editar y eliminar tags en Ghost.|
| F002  | Gestión de Posts    | Permite al administrador crear, editar, eliminar posts, entre otras acciones, en Ghost.|
| F003  | Gestion Pages       | Permite al administrador crear páginas en borrador, publicarlas, agendarlas, editarlas, entre otras.|
| F004  | Register/Login      | Permite al administrador crear una cuenta cuando se setea desdede cero el sitio y logearse |
| F005  | Gestion Members     | Permite al administrador crear miembros, editartlos, buscarlos por nombre, entre otras.|
### Listado de Escenarios

| ID    | ID Funcionalidad  | Descripción                                                                 |
|-------|-------------------|-----------------------------------------------------------------------------|
| E001  | F001              | Crear un nuevo tag desde la vista de administración.                        |
| E002  | F001              | Editar el nombre, color y descripción de un tag previamente creado.         |
| E003  | F001              | Eliminar un tag existente y verificar que desaparece del listado.           |
| E004  | F001              | Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.     |
| E005  | F001              | Crear un tag con color inválido (no hex) y verificar mensaje de error.      |
| E006  | F002              | Crear y publicar un Post y verificar que es creado.                         |
| E007  | F002              | Crear un post sin publicar, dejandolo como draft y verificar que es creado. |
| E008  | F002              | Borrar un post previamente publicado y verificar que es borrado.               |
| E009  | F002              | Borrar un draft post y verificar que es borrado.                               |
| E010  | F002              | Editar un post publicado y verificar que es editado.                  |
| E011  | F004              | Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente           |
| E012  | F004              | Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso          |
| E013  | F005              | Intentar Crear un nuevo Miembro por primera vez luego de logearse           |
| E014  | F005              | Intentar Crear un nuevo Miembro con correo repetido luego de logearse       |
| E015  | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre        |
| E016  | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente        |
| E017  | F003              | Crear una página en draft y verificar su estado en el listado de páginas como "Draft".        |
| E018  | F003              | Publicar una página y verificar su estado en el listado de páginas como "Published"   |
| E019  | F003              | Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"       |
| E020  | F003              | Quitar publicación a una página publicada y moverse al estado "Draft".      |
| E021  | F003              | Desagendar página y moverse al estado "Draft"         |

### El resumen de los pros y los contras de las herramientas para regresión visual utilizadas

### Kraken
#### Pros:
1. La integración con Gherkin (Cucumber) facilita el uso del patrón Given-When-Then y facilitando pruebas entendibles por personas no técnicas.
2. Soporte completo para pruebas E2E en web y móviles (aunque en este proyecto solo se usó para web).
3. El sistema de reportes que viene integrado aporta muy buena informacion sobre el set de pruebas.
4. Soporta flujos paralelos y permite simular varios usuarios.

#### Contras:
1. Requiere más configuración inicial debido a los archivos properties.json, mobile.json, steps, e instalación de dependencias.
2. Limitaciones al momento de correr varios archivos .feature en SO Windows.

### Cypress
#### Pros:
1. El soporte nativo con pageObject facilita el uso modular y mantenimiento de las clases y funciones (reusables).
2. Amplia documentación y comunidad activa: Al ser una herramienta ampliamente adoptada, es más fácil encontrar soluciones y ejemplos para resolver errores.
3. La UI incluida con la herramienta facilita el entendimiento y el progreso de las pruebas.
4. Recarga rápida y automatica de las pruebas cada vez que se realiza un cambio.

#### Contras:
1. La interacción con el navegador se dificulta en algunos componentes que dependen de eventos del DOM y aunque se pueden resolver (usando opciones o metodos), esto require una curva de aprendizaje.
2. Las pruebas están confinadas a una sola ventana del navegador, lo que impide probar múltiples tabs o ventanas simultáneas
