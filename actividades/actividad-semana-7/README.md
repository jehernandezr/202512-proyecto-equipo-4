# Informe de Actividad - Semana 7

> [!CAUTION]
> **Importante:** Recuerden que las entregas deben ser autocontenidas, es decir, solamente se calificará el contenido que se incluido en el repositorio del equipo. En caso de tener archivos multimedia, utilicen un gestor de contenidos (_Google Drive, YouTube, etc._) donde se evidencie la última fecha de edición y agreguen los enlaces al informe.

## Participantes

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villarreal  | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |


## Enlaces y Referencias
> [!NOTE]
> Liste todos los enlaces que consideren relevantes o necesarios para el informe.


---

## Informe Actividades

Durante la ejecución de los 120 escenarios de prueba E2E, distribuidos entre las estrategias de generación de datos requeridas: Data pool a-priori, Data pool dinámico (online) y Pseudo-aleatoria (independiente). Se reutilizaron funcionalidades existentes y se adaptaron para soportar entradas usando las herramientas de Kraken y Cypress.

Actividades a destacar:
- Integrar Mockaroo para consumir datos desde un API (data pool dinámico).
- Crear archivos .json con Mockaroo para escenarios a-priori.
- Usar la librería Faker.js para generar datos pseudo-aleatorios en pruebas automatizadas de Kraken y Cypress.
- Se ejecutarón pruebas de borde para multiples campos en el sistema.
- Se continuó con buenas prácticas: Page Object Model y Given-When-Then.
- Verificar el correcto funcionamiento de inputs complejos como títulos, extractos y cuerpos con caracteres especiales, emojis, scripts, idiomas no latinos, etc.

En general, se alcanzó el objetivo de ejecutar los 120 escenarios que nos llevaron a encontrar **2** issues.

### Descripción de Estrategias Utilizadas

Durante el desarrollo de los escenarios de prueba automatizados, se aplicaron las tres estrategias requeridas para la generación de datos, cada una respaldada por herramientas específicas como Mockaroo, Faker.js, data y/o archivos definidos manualmente.

**Data Pool A-priori**

Se utilizaron datos generados previamente y guardados directamente en la prueba, como outlines y/o como archivos .json en la carpeta fixtures.

**Data Pool Dinámico (online)**

Se consumieron datos desde la API pública de Mockaroo mediante schemas en funciones definidos en pageObject.

**Pseudo-aleatoria (independiente)**

Se generaron datos de forma dinámica con Faker.js usando funciones definidos en pageObject.


### Listado de Funcionalidades

| ID    | Funcionalidad       | Descripción                                                     |
|-------|---------------------|-----------------------------------------------------------------|
| F001  | Gestión de Tags     | Permite al administrador crear, editar y eliminar tags en Ghost.|
| F002  | Gestión de Posts    | Permite al administrador crear, editar, eliminar posts, entre otras acciones, en Ghost.|
| F003  | Gestion Pages       | Permite al administrador crear páginas en borrador, publicarlas, agendarlas, editarlas, entre otras.|
| F004  | Register/Login      | Permite al administrador crear una cuenta cuando se setea desdede cero el sitio y logearse |
| F005  | Gestion Members     | Permite al administrador crear miembros, editartlos, buscarlos por nombre, entre otras.|


### Listado de Escenarios

| ID   | ID Funcionalidad | Descripción | Estrategias de Generación de Datos    | Herramienta |  Oráculo | Cantidad |
|:---:|:---:|----|------|:---:|:---:|:---:|
| E001 |F001 |Crear un nuevo tag desde la vista de administración.                                               |        ||||
| E002 | F001|Editar el nombre, color y descripción de un tag previamente creado.                                |        ||||
| E003 |F001 | Eliminar un tag existente y verificar que desaparece del listado.                                  |        ||||
| E004 |F001 | Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.                            |        ||||
| E005 |F001 | Crear un tag con color inválido (no hex) y verificar mensaje de error.                             |        ||||
| E006.1 | F002 | Crear un post con titulos naughty y publicarlo. | Data pool dinámico usando la API Mockaroo usando getMockaroo() en pageObject con el schema post_title_naughty. | Cypress|Positivo | 5 |
| E006.2 |F002 | Crear un post con body text naughty y publicarlo. | Data pool a-priori usando Mockaroo usando usando getMockaroo() en pageObject con body_text_naughty.json guardado en la carpeta fixtures. |Cypress| Positivo |5 |
| E006.3 | F002| Crear y publicar un Post con caracteres igual o menores al limite de 255. |Data pool a-priori usando outlines. Los títulos de 254 y 255 caracteres fueron creados manualmente |Kraken| Positivo |2 |
| E006.4 | F002 |Crear y publicar un Post con caracteres mayor al limite de 255. | Data pool a-priori. Título de 256 caracteres incluido manualmentee.|Kraken| Negativo | 1 |
| E008.1 |F002 | Crear un draft post y verificar que es guardado. | Pseudo-aleatoria usando Faker.js. Títulos para draft generados aleatoriamente. |Kraken| Positivo | 4 |
| E010.1 |F002 | Editar un post publicado con títulos naughty y re-publicarlo. | Data pool a-priori usando Mockaroo usando edit_title_naughty.json guardado en la carpeta fixtures. |Cypress| Positivo | 5| 
| E011 | F004 |Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente                         |        ||||
| E012 | F004 |Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso    |        ||||
| E013 | F005 |Intentar Crear un nuevo Miembro por primera vez luego de logearse                                  |        ||||
| E014 | F005 |Intentar Crear un nuevo Miembro con correo repetido luego de logearse                              |        ||||
| E015 | F005| Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre |        ||||
| E016 | F005| Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente       |        ||||
| E017 | F003 |Crear una página en draft y verificar su estado en el listado de páginas como "Draft".             |        ||||
| E018 | F003 |Publicar una página y verificar su estado en el listado de páginas como "Published"                |        ||||
| E019 | F003 |Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"  |        ||||
| E020 |F003 | Quitar publicación a una página publicada y moverse al estado "Draft".                             |        ||||
| E021 | F003| Desagendar página y moverse al estado "Draft"                                                      |        ||||
| E022.1 | F002 |Ingresar un extracto (resumen) de post con caracteres menores o iguales a 300 chars y publicarlo. | Data pool a-priori. Extractos de 299 y 300 caracteres definidos manualmente. |Cypress|Positivo|2|
| E022.2 | F002 |Ingresar un extracto (resumen) de post con caracteres mayores a 300 chars y obtener error de limite. |Data a-priori. Extracto de 301 definidos manualmente. |Cypress| Negativo | 1 |
| E022.3 | F002 |Ingresar un extracto (resumen) de post naughty y publicarlo. |Data pool pseudo-aleatoria usando Faker.js. Función getFaker() en pageObject| Cypress|Positivo | 5 |
| |  | | | | **Total**   | **120** |

### Reporte de Issues

| ID      | Descripción                                              |
|---------|----------------------------------------------------------|
|[BUG001](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/16)| Creación de títulos con emojis en Post |
|[BUG002](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/17)|Creación de títulos con caracteres especiales en Post|


### El resumen de los pros y los contras de las herramientas para regresión visual utilizadas
