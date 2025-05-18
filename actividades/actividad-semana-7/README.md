# Informe de Actividad - Semana 7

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
> [!NOTE]
> Liste todos los enlaces que consideren relevantes o necesarios para el informe.


---

## Informe Actividades

> [!NOTE]
> Describa brevemente las actividades realizadas durante la semana, los logros alcanzados y cualquier desafío encontrado.

### Descripción de Estrategias Utilizadas

> [!IMPORTANT]
> Se debe evidenciar en la descripción que se usan las tres estrategias solicitada para generación de datos.


### Listado de Funcionalidades

| ID    | Funcionalidad       | Descripción                                                     |
|-------|---------------------|-----------------------------------------------------------------|
| F001  | Gestión de Tags     | Permite al administrador crear, editar y eliminar tags en Ghost.|
| F002  | Gestión de Posts    | Permite al administrador crear, editar, eliminar posts, entre otras acciones, en Ghost.|
| F003  | Gestion Pages       | Permite al administrador crear páginas en borrador, publicarlas, agendarlas, editarlas, entre otras.|
| F004  | Register/Login      | Permite al administrador crear una cuenta cuando se setea desdede cero el sitio y logearse |
| F005  | Gestion Members     | Permite al administrador crear miembros, editartlos, buscarlos por nombre, entre otras.|


### Listado de Escenarios

| ID    | ID Funcionalidad  | Estrategias de Generación de Datos    |
|------|----------------------------------------------------------------------------------------------------|--------|
| E001 | Crear un nuevo tag desde la vista de administración.                                               |        |
| E002 | Editar el nombre, color y descripción de un tag previamente creado.                                |        |
| E003 | Eliminar un tag existente y verificar que desaparece del listado.                                  |        |
| E004 | Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.                            |        |
| E005 | Crear un tag con color inválido (no hex) y verificar mensaje de error.                             |        |
| E006 | Crear y publicar un Post y verificar que es creado.                                                |        |
| E007 | Eliminar un post previamente publicado y verificar que es borrado.                                 |        |
| E008 | Crear un post sin publicar, dejandolo como draft y verificar que es creado.                        |        |
| E009 | Eliminar un draft post y verificar que es borrado.                                                 |        |
| E010 | Editar un post publicado y verificar que es editado.                                               |        |
| E011 | Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente                         |        |
| E012 | Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso    |        |
| E013 | Intentar Crear un nuevo Miembro por primera vez luego de logearse                                  |        |
| E014 | Intentar Crear un nuevo Miembro con correo repetido luego de logearse                              |        |
| E015 | Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre |        |
| E016 | Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente       |        |
| E017 | Crear una página en draft y verificar su estado en el listado de páginas como "Draft".             |        |
| E018 | Publicar una página y verificar su estado en el listado de páginas como "Published"                |        |
| E019 | Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"  |        |
| E020 | Quitar publicación a una página publicada y moverse al estado "Draft".                             |        |
| E021 | Desagendar página y moverse al estado "Draft"                                                      |        |


### El resumen de los pros y los contras de las herramientas para regresión visual utilizadas
