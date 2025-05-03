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
> [!NOTE]
> Liste todos los enlaces que consideren relevantes o necesarios para el informe.


---

## Informe Actividades

> [!NOTE]
> Describa brevemente las actividades realizadas durante la semana, los logros alcanzados y cualquier desafío encontrado.

### Listado de Funcionalidades

| ID    | Funcionalidad       | Descripción                                                     |
|-------|---------------------|-----------------------------------------------------------------|
| F001  | Gestión de Tags     | Permite al administrador crear, editar y eliminar tags en Ghost.|
| F002  | Gestión de Posts    | Permite al administrador crear, editar, eliminar posts, entre otras acciones, en Ghost.|
| F004  | Register/Login      | Permite al administrador crear una cuenta cuando se setea desdede cero el sitio y logearse |
| F005  | Gestion Members     | Permite al administrador crear miembros, editartlos, buscarlos por nombre, entre otras.|
### Listado de Escenarios

| ID    | ID Funcionalidad  | Descripción                                                                 |
|-------|-------------------|-----------------------------------------------------------------------------|
| E001  | F001              | Crear un nuevo tag desde la vista de administración.                        |
| E002  | F001              | Editar el nombre, color y descripción de un tag previamente creado.         |
| E003  | F001              | Eliminar un tag existente y verificar que desaparece del listado.           |
| E004  | F001              | Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.     |
| E005  | F001              | Intentar crear un tag sin nombre y validar el mensaje de error.             |
| E006  | F002              | Crear y publicar un Post y verificar que es creado.                         |
| E007  | F002              | Crear un post sin publicar, dejandolo como draft y verificar que es creado. |
| E008  | F002              | Borrar un post previamente publicado y verificar que es borrado.               |
| E009  | F002              | Borrar un draft post y verificar que es borrado.                               |
| E010  | F002              | Editar un post publicado y verificar que es editado.                  |
| E011  | F004              | Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente           |
| E012  | F004              | Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso          |
| E013  | F005              | Intentar Crear un nuevo Miembro por primera vez luego de logearse           |
| E014  | F005              | Intentar Crear un nuevo Miembro Luego de tener +1 creados  luego de logearse       |
| E015  | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre        |
| E016  | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente        |

### El resumen de los pros y los contras de las herramientas para regresión visual utilizadas

### Kraken
#### Pros:
1. La integración con Gherkin (Cucumber) facilita el uso del patrón Given-When-Then y facilitando pruebas entendibles por personas no técnicas.

#### Contras:
1. Requiere más configuración inicial debido a los archivos properties.json, mobile.json, steps, e instalación de dependencias.
2. Limitaciones al momento de correr varios archivos .feature en SO Windows.

### Cypress
#### Pros:
1. El soporte nativo con pageObject facilita el uso modular y mantenimiento de las clases y funciones (reusables).
2. 

#### Contras:
1. La interacción con el navegador se dificulta en algunos componentes que dependen de eventos del DOM y aunque se pueden resolver (usando opciones o metodos), esto require una curva de aprendizaje.
2. 
