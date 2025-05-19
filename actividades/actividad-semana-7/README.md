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

En general, se alcanzó el objetivo de ejecutar los 120 escenarios que nos llevaron a encontrar **6** issues.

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
| E001.1 | F001             | Crear tag con datos válidos                                                      | a-priori                          | Cypress     | Positivo | 1        |
| E001.2 | F001             | Crear tag sin nombre                                                             | pseudo-aleatoria                  | Kraken      | Negativo | 1        |
| E001.3 | F001             | Crear tag con slug con caracteres no permitidos                                  | pseudo-aleatoria                  | Cypress     | Positivo | 1        |
| E001.4 | F001             | Crear tag con Naughty String en nombre                                           | dinámica                          | Kraken      | Positivo | 1        |
| E001.5 | F001             | Crear tag con descripción de 512 caracteres (límite excedido)                    | a-priori                          | Cypress     | Negativo | 1        |
| E001.6 | F001             | Crear 3 tags válidos en lote desde Mockaroo                                      | dinámica                          | Kraken      | Positivo | 1        |
| E002.1 | F001             | Editar nombre, color y descripción                                               | a-priori                          | Cypress     | Positivo | 1        |
| E002.2 | F001             | Editar y agregar emoji al nombre del tag                                         | a-priori                          | Kraken      | Positivo | 1        |
| E002.3 | F001             | Cambiar color por string con caracteres especiales                               | pseudo-aleatoria                  | Cypress     | Negativo | 1        |
| E002.4 | F001             | Editar tag con datos generados random                                            | pseudo-aleatoria                  | Kraken      | Positivo | 1        |
| E002.5 | F001             | Editar con texto naughty en descripción                                          | dinámica                          | Cypress     | Positivo | 1        |
| E002.6 | F001             | Editar tag y cambiar slug a uno que ya existe                                    | a-priori                          | Kraken      | Negativo | 1        |
| E002.7 | F001             | Editar la descripción del tag a más de 500 caracteres                            | dinámica                          | Cypress     | Negativo | 1        |
| E003.1 | F001             | Eliminar tag existente                                                           | a-priori                          | Kraken      | Positivo | 1        |
| E003.2 | F001             | Crear y eliminar tag con nombre de 1 carácter                                    | pseudo-aleatoria                  | Cypress     | Positivo | 1        |
| E003.3 | F001             | Crear y eliminar 2 tags con Mockaroo                                             | dinámica                          | Kraken      | Positivo | 1        |
| E003.4 | F001             | Crear y eliminar tag con emoji en el nombre                                      | pseudo-aleatoria                  | Cypress     | Positivo | 1        |
| E003.6 | F001             | Eliminar tag con nombre largo (191 caracteres, el maximo permitido)              | dinámica                          | Kraken      | Positivo | 1        |
| E004.1 | F001             | Crear tag que inicia con # y verificar que aparece en Internal                   | a-priori                          | Cypress     | Positivo | 1        |
| E004.2 | F001             | Crear tag con slug pseudoaleatorio con símbolos y verificar sanitización         | pseudo-aleatoria                  | Kraken      | Positivo | 1        |
| E004.3 | F001             | Crear tag interno con datos de Mockaroo                                          | dinámica                          | Cypress     | Positivo | 1        |
| E004.4 | F001             | Crear tag interno con emoji en el nombre                                         | dinámica                          | Kraken      | Positivo | 1        |
| E004.5 | F001             | Crear tag interno con slug duplicado                                             | a-priori                          | Cypress     | Positivo | 1        |
| E004.6 | F001             | Crear lote de 3 tags internos válidos desde Mockaroo                             | dinámica                          | Kraken      | Positivo | 1        |
| E005.1 | F001             | Crear tag con color no hexadecimal (string)                                      | a-priori                          | Cypress     | Negativo | 1        |
| E005.2 | F001             | Crear tag con color inválido (5 caracteres)                                      | a-priori                          | Kraken      | Negativo | 1        |
| E005.3 | F001             | Usar color rgb(255,0,0) como valor inválido                                      | pseudo-aleatoria                  | Cypress     | Negativo | 1        |
| E005.4 | F001             | Crear tag con color no hexadecimal (nombre de color)                             | dinámica                          | Kraken      | Negativo | 1        |
| E005.5 | F001             | Crear tag con color numérico tipo hex                                            | pseudo-aleatoria                  | Cypress     | Positivo | 1        |
| E005.6 | F001             | Crear tag con color malformado                                                   | dinámica                          | Kraken      | Negativo | 1        |
| E006.1 | F002 | Crear un post con titulos naughty y publicarlo. | Data pool dinámico usando la API Mockaroo usando getMockaroo() en pageObject con el schema post_title_naughty. | Cypress|Positivo | 5 |
| E006.2 |F002 | Crear un post con body text naughty y publicarlo. | Data pool a-priori usando Mockaroo usando usando getMockaroo() en pageObject con body_text_naughty.json guardado en la carpeta fixtures. |Cypress| Positivo |5 |
| E006.3 | F002| Crear y publicar un Post con caracteres igual o menores al limite de 255. |Data pool a-priori usando outlines. Los títulos de 254 y 255 caracteres fueron creados manualmente |Kraken| Positivo |2 |
| E006.4 | F002 |Crear y publicar un Post con caracteres mayor al limite de 255. | Data pool a-priori. Título de 256 caracteres incluido manualmentee.|Kraken| Negativo | 1 |
| E008.1 |F002 | Crear un draft post y verificar que es guardado. | Pseudo-aleatoria usando Faker.js. Títulos para draft generados aleatoriamente. |Kraken| Positivo | 4 |
| E010.1 |F002 | Editar un post publicado con títulos naughty y re-publicarlo. | Data pool a-priori usando Mockaroo usando edit_title_naughty.json guardado en la carpeta fixtures. |Cypress| Positivo | 5| 
| E011.1 | F004 |Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente                         |  a-priori      |Cypress|Positivo|1|
| E011.2 | F004 |Intentar Crear una cuenta admin nueva en el setup algunos datos vacios                             |  a-priori      |Cypress|Negativa|1|
| E011.3 | F004 |Intentar Crear una cuenta admin nueva en el setup datos frontera                                   |  dinamica       |Cypress|Positivo|1|
| E011.4 | F004 |Intentar Crear una cuenta admin nueva en el setup datos invalidos                                  |  pseudo-aleatoria |Cypress|Negativa|1|
| E011.5 | F004 |Intentar Crear una cuenta admin nueva en el setup datos correctos pero correo Invalido             |  pseudo-aleatoria |Cypress|Negativa|1|
| E012.1 | F004 |Intento de Login con credenciales vacias                                                           |  a-priori         |Cypress|Negativa|1|
| E012.2 | F004 |Intento de Login con credenciales invalidas en formato incorrecto                                  |  pseudo-aleatoria |Cypress|Negativa|1|
| E012.3 | F004 |Intento de Login con correo invalido contraseña correcta                                           |  pseudo-aleatoria |Cypress|Negativa|1|
| E012.4 | F004 |Intento de Login con correo valido y contraseña incorrecta                                         |  pseudo-aleatoria |Cypress|Negativa|1|
| E012.5 | F004 |Intento de Login con credenciales incorrectas y retrie de login correcto                           |  pseudo-aleatoria |Cypress|Mixta|1|
| E012.6 | F004 |Intento de Login con credenciales incorrectas y muchos retries bloquear usuario                    |  pseudo-aleatoria |Cypress|Negativa|1|
| E013.1 | F005 |Intentar Crear un nuevo Miembro Datos Validos                                                      |  a-priori         |Cypress|Positiva|5|
| E013.2 | F005 |Intentar Crear un nuevo Miembro con tag no valido                                                  |  dinamica         |Cypress|Negativa|5|
| E013.3 | F005 | Intentar Crear un nuevo Miembro con email o nombre o note no valido                               |  dinamica         |Cypress|Negativa|3|
| E014 | F005 |Intentar Crear un nuevo Miembro con correo repetido luego de logearse                                |  a-priori         |Cypress|Mixta|5|
| E015 | F005| Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre |  a-priori           |Cypress|Positiva|1|
| E016 | F005| Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente       | a-prioria + pseudo-aleatoria  |Cypress|Positiva|5|
| E017.1 | F003 |Crear una página en draft con título menor o igual a 255.       | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E017.2 | F003 | Intentar publicar una página con título mayor a 255 caracteres.| Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E017.3 | F003 | Publicar una página con título cadena vacía.                   | A-priori                  | Cypress | Negativo |1|
| E017.4 | F003 | Editar título de una página publicada.                         | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E018.1 | F003 |Publicar una página con imagen válida.                          | Data pool Faker.js | Cypress | Positivo |1|
| E018.2 | F003 |Intentar cargar un archivo de tipo texto en entrada para imágenes. | Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E019.1 | F003 |Publicar una página con párrafos de caracteres normales.           | Pseudo-aleatoria Faker.js  | Cypress | Positivo |1|
| E019.2 | F003 |Publicar una página con párrafos de caracteres especiales.         | Data pool y Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E019.3 | F003 |Editar el contenido de una página publicada.                       | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E020.1 |F003 | Publicar una página con URL personalizado válido.                  | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E020.2 |F003 | Intentar crear una página con URL no válido.                       | A-priori | Cypress | Negativo |1|
| E020.3 |F003 | Editar la url de una página publicada.                             | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E021.1 | F003| Agendar una página y verificar su estado en el listado de páginas como "Scheduled". | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E021.2 | F003| Tratar de agendar una página sin fecha válida.                                      | A-priori | Cypress | Negativo |1|
| E021.3 | F003| Intentar agendar una página con una fecha pasada.                                   | Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E022.1 | F002 |Ingresar un extracto (resumen) de post con caracteres menores o iguales a 300 chars y publicarlo. | Data pool a-priori. Extractos de 299 y 300 caracteres definidos manualmente. |Cypress|Positivo|2|
| E022.2 | F002 |Ingresar un extracto (resumen) de post con caracteres mayores a 300 chars y obtener error de limite. |Data a-priori. Extracto de 301 definidos manualmente. |Cypress| Negativo | 1 |
| E022.3 | F002 |Ingresar un extracto (resumen) de post naughty y publicarlo. |Data pool pseudo-aleatoria usando Faker.js. Función getFaker() en pageObject| Cypress|Positivo | 5 |
| E023.1 | F003| Publicar una página con cuerpo tipo HTML. | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E023.2 | F003| Editar una página con cuerpo tipo HTML.   | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E024.1 | F003| Publicar una página con cuerpo tipo MARKDOWN. | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E024.2 | F003| Editar una página con cuerpo tipo MARKDOWN.   | Pseudo-aleatoria Faker.j  | Cypress | Positivo |1|
| E025.1 | F003| Publicar una página con botón.                | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E025.2 | F003| Publicar botón con caracteres especiales.     | Data pool y Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E025.3 | F003| Publicar botón con texto largo.               | Pseudo-aleatoria Faker.js | Cypress | Negativo |1|
| E026.1 | F003| Actualizar fecha de publicación.              | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E026.2 | F003| Ingresar fecha errónea en publicación de página. | A-priori | Cypress | Negativo |1|
| E026.3 | F003| Actualizar hora de publicación.                  | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E026.4 | F003| Ingresar hora errónea en publicacion de página.  | A-priori | Cypress | Negativo |1|
| E027.1 | F003| Quitar publicación a una página publicada y moverse al estado "Draft"    | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| E028.1 | F003| Desagendar página y moverse al estado "Draft".                           | Pseudo-aleatoria Faker.js | Cypress | Positivo |1|
| |  | | | | **Total**   | **120** |

### Reporte de Issues

| ID      | Descripción                                              |
|---------|----------------------------------------------------------|
|[BUG001](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/16)| Creación de títulos con emojis en Post |
|[BUG002](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/17)|Creación de títulos con caracteres especiales en Post|
|[BUG003](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/15)| Permitir crear cuenta admin con correo invalido |
|[BUG004](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/19)| Error Mal mapeado sobre el nombre de un miembro pero relacionado a un tag|
|[BUG005](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/18)| No se le muestra al usuario el numero maximo de caracteres muestra error backend |
|[BUG006](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues/20)| Se daña el layout al poner un nombre muy largo|
