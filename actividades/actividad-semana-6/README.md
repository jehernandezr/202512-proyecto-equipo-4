# Informe de Actividad - Semana 6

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
* Video explicativo de la actividad: [Enlace](https://uniandes-my.sharepoint.com/:v:/g/personal/d_rojasb_uniandes_edu_co/EYXAjXEpgGJJhqC8DG3pflcBlBdTWhjPPXIAU5PJMXdeng?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=rTHzH1)
* Documento Estrategia de Pruebas: [Enlace](https://uniandes-my.sharepoint.com/:b:/g/personal/d_rojasb_uniandes_edu_co/EQqmST5gsApNuQlQZs8DR60BXOcnyE3eiJ5F_PJfZjP5Ug?e=zEzGl8)
* Carpeta de evidencias: [Enlace](https://uniandes-my.sharepoint.com/:f:/g/personal/d_rojasb_uniandes_edu_co/EmzbUQxjxiRBtrPGH1EOm5sBfW2C2seb7DJybVvVnFqNJQ)


---

## Informe Actividades


| ID    | Actividad                                                       | Descripción                                                                                                   |
|-------|-----------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| A001  | Aprendizaje Backstop                                            | Estudio y configuración de BackstopJS para pruebas de regresión visual.                                       |
| A002  | Aprendizaje Resemble                                            | Estudio y configuración de Resemble.js para comparación y análisis de diferencias en imágenes.                |
| A003  | Selección de Features a probar                                  | Identificación y priorización de las funcionalidades críticas a cubrir en las pruebas automatizadas.         |
| A004  | Distribución de Features a probar                               | Asignación de features entre miembros del equipo y definición de responsables para cada conjunto de pruebas.  |
| A005  | Ajuste de escenarios para pruebas sobre la versión Base         | Adaptación y refinamiento de escenarios de prueba para alinearse con la versión base de la aplicación.       |
| A006  | Generación de script Backstop para pruebas con Cypress          | Creación de script de BackstopJS que compara capturas de pantalla generadas por Cypress con referencias.      |
| A007  | Generación de script Resemble para pruebas con Kraken           | Creación de script de Resemble.js que compara imágenes de pruebas generadas por Kraken con imágenes de referencia. |
| A008  | Análisis de pros y contras                                      | Evaluación de ventajas y desventajas de las herramientas y enfoques utilizados durante el proceso.            |
| A009  | Recolección de evidencias de las pruebas                        | Captura de pantalla y videos generados durante la ejecución de pruebas.                                       |
| A010  | Documentación de la actividad                                   | Creación de documentación interna y actualización del repositorio con guías de uso y resultados obtenidos.    |


### Listado de Funcionalidades

| ID    | Funcionalidad       | Descripción                                                     |
|-------|---------------------|-----------------------------------------------------------------|
| F001  | Gestión de Tags     | Permite al administrador crear, editar y eliminar tags en Ghost.|
| F002  | Gestión de Posts    | Permite al administrador crear, editar, eliminar posts, entre otras acciones, en Ghost.|
| F003  | Gestion Pages       | Permite al administrador crear páginas en borrador, publicarlas, agendarlas, editarlas, entre otras.|
| F004  | Register/Login      | Permite al administrador crear una cuenta cuando se setea desdede cero el sitio y logearse |
| F005  | Gestion Members     | Permite al administrador crear miembros, editartlos, buscarlos por nombre, entre otras.|


### Listado de Escenarios

| ID   | ID Funcionalidad  | Descripción                                                                                        | Base | RC  |
|------|-------------------|----------------------------------------------------------------------------------------------------|:----:|:---:|
| E001 | F001              | Crear un nuevo tag desde la vista de administración.                                               |  x   |  x  |
| E002 | F001              | Editar el nombre, color y descripción de un tag previamente creado.                                |      |  x  |
| E003 | F001              | Eliminar un tag existente y verificar que desaparece del listado.                                  |  x   |  x  |
| E004 | F001              | Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.                            |      |  x  |
| E005 | F001              | Crear un tag con color inválido (no hex) y verificar mensaje de error.                             |      |  x  |
| E006 | F002              | Crear y publicar un Post y verificar que es creado.                                                |  x   |  x  |
| E007 | F002              | Eliminar un post previamente publicado y verificar que es borrado.                                 |  x   |  x  |
| E008 | F002              | Crear un post sin publicar, dejandolo como draft y verificar que es creado.                        |      |  x  |
| E009 | F002              | Eliminar un draft post y verificar que es borrado.                                                 |      |  x  |
| E010 | F002              | Editar un post publicado y verificar que es editado.                                               |      |  x  |
| E011 | F004              | Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente                         |  x   |  x  |
| E012 | F004              | Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso    |      |  x  |
| E013 | F005              | Intentar Crear un nuevo Miembro por primera vez luego de logearse                                  |      |  x  |
| E014 | F005              | Intentar Crear un nuevo Miembro con correo repetido luego de logearse                              |  x   |  x  |
| E015 | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre |  x   |  x  |
| E016 | F005              | Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente       |      |  x  |
| E017 | F003              | Crear una página en draft y verificar su estado en el listado de páginas como "Draft".             |   x  |  x  |
| E018 | F003              | Publicar una página y verificar su estado en el listado de páginas como "Published"                |   x  |  x  |
| E019 | F003              | Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"  |   x  |  x  |
| E020 | F003              | Quitar publicación a una página publicada y moverse al estado "Draft".                             |      |  x  |
| E021 | F003              | Desagendar página y moverse al estado "Draft"                                                      |      |  x  |

### Reporte de Incidencias

Durante la ejecución de las pruebas de regresión visual, se compararon **10 escenarios funcionales**, cada uno con múltiples pasos capturados, entre las versiones **Ghost 4.5 (versión base)** y **Ghost 5.115 (versión rc)**.

Los resultados mostraron que la mayoría de los pasos presentan **diferencias visuales significativas**, lo cual era **esperado y justificado**, dado que estas versiones están separadas por una amplia brecha temporal y representan **cambios sustanciales en la evolución de la interfaz de usuario** del sistema.

Las diferencias identificadas no corresponden a errores ni regresiones, sino que la mayoría corresponden a **mejoras en diseño visual, estructura y experiencia de usuario**, como:

- Reorganización de elementos UI
- Nuevos estilos y tipografías
- Ajustes de espaciado y comportamiento dinámico
- Reducción del número de clics necesarios para completar tareas

Sin embargo, en la sección ["Issues"](https://github.com/Uniandes-MISW4103/202512-proyecto-equipo-4/issues) de este repositorio, se registraron algunos de los cambios que a consideración del equipo de pruebas representaron un cambio visual representativo del sistema debido a la lejania entre las versiones (v4.5 y v5.115).

Finalmente, cabe mencionar que el ejercicio **confirma la utilidad de las pruebas de regresión visual** como mecanismo de validación ante saltos grandes de versión.

### El resumen de los pros y los contras de las herramientas para regresión visual utilizadas
### ResembleJS
#### Pros:
1. Es flexible y personalizable, permitiendo controlar cómo se comparan las imágenes y qué hacer con el resultado.
2. Es ligero y no requiere dependencias complejas.
3. Se integra fácilmente con cualquier stack, ya que es solo una librería de Node.js.

#### Contras:
1. No tiene interfaz gráfica integrada, por lo que requiere construir el HTML para visualizar las diferencias.
2. No automatiza flujos completos, solo compara imágenes ya generadas.
3. El umbral (threshold) no es declarativo y tocaría escribir la lógica de comparación.


### BackstopJS
#### Pros:
1. Incluye CLI y flujo completo de VRT, capturando, comparando, reportando y abriendo resultados con solo 3 comandos.
2. Ofrece una interfaz HTML visual que compara las capturas, porcentaje de cambio y permite la navegación por escenarios.
3. La configuración declarativa por escenario permite definir misMatchThreshold, viewport, URL, selectores, delays y más.
4. Permite definir múltiples escenarios y viewports fácilmente, lo que facilita probar visualmente diferentes estados de una app con una sola configuración.

#### Contras:
1. Es más pesado y estructurado, requiriendo una estructura de carpetas y configuración más rígida.
2. Requiere mantener imágenes y rutas organizadas estrictamente para que los escenarios se ejecuten correctamente.
3. Solo funciona con Puppeteer, por lo que está limitado a navegadores tipo Chromium, sin soporte directo para Firefox o Safari.
