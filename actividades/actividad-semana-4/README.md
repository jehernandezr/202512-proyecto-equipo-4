# Informe de Actividad - Semana 4

> [!CAUTION]
> **Importante:** Recuerden que las entregas deben ser autocontenidas, es decir, solamente se calificará el contenido que se incluido en el repositorio del equipo. En caso de tener archivos multimedia, utilicen un gestor de contenidos (_Google Drive, YouTube, etc._) donde se evidencie la última fecha de edición y agreguen los enlaces al informe.

## Participantes

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villarreal   | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |

---

## Enlaces y Referencias
> [!NOTE]
> Liste todos los enlaces que consideren relevantes o necesarios para el informe.

| Recurso                    | Enlace                        |
|----------------------------|-------------------------------|
| Estrategia de pruebas      | [enlace](https://uniandes-my.sharepoint.com/:b:/g/personal/d_rojasb_uniandes_edu_co/EQTGZmQNGLNJndL939meoTAByoI4gT6yxN4rc3fPk2DW4g)                             |
| Video presentación                     |  [enlace](https://uniandes-my.sharepoint.com/:v:/g/personal/d_rojasb_uniandes_edu_co/ETt0KxlIXf1MgcM6rXCF5pIBOsoJo_GgtZtISvb-5MwTEw)                           |
| Video de la ejecución de Ripper| [enlace](https://uniandes-my.sharepoint.com/:v:/g/personal/d_rojasb_uniandes_edu_co/ESu2nKNUE0hBoVAdwfMIE5EBpFzGWOUad8Q_1_Ns-TisHQ?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=Fmdoyh)|
|Videos de ejecución de Monkey| [enlace](https://uniandes-my.sharepoint.com/:f:/g/personal/f_parrav_uniandes_edu_co/EgovwwZ7WDNDhZ0UYJb4H48BzTO3jcuMsJZT7J4hhhfKKg?e=9en2yv)|
|Presentación ppt|[enlace](https://uniandes-my.sharepoint.com/:b:/g/personal/d_rojasb_uniandes_edu_co/EcscUZNMCZxOi2vrbbTUjoMB2wVEICvHlL41P7aj5fiNYw?e=PxUwx0)|

---

## Informe Actividades

> [!NOTE]
> Describa brevemente las actividades realizadas durante la semana, los logros alcanzados y cualquier desafío encontrado.

|Actividades de la semana| Fecha |
|---|---|
|Revisión de calificación y comentarios del trabajo de la semana 3|  21/04/2025|
|Identificación de objetivos de la semana 04| 21/04/2025|
|Corrección de objetivos y comentarios de documento Estrategia de Pruebas|  22/04/2025|
|Ejecución de Monkey y Ripper|  22/04/2025 |
|Corrección de TNT y Distribución de Esfuerzo del documento Estrategia de pruebas |  24/04/2025|
|Ajustes a Monkey y Ripper|24/04/2025 - 27/04/2025|
|Análisis de resultados de Monkey y Ripper| 27/04/2025|
|Video de corrección de la Estrategia de Pruebas y Pros y Contras de las pruebas de reconocimiento|  27/04/2025 |

---

### Monkey y Smart-Monkey Testing - Resultados

**Semilla:  8503392739524607**

La prueba `monkey.js` fue ejecutada sobre el sistema Ghost de manera aleatoria y de allí se determinó:

- Se detectó que el proceso de Sign In en Ghost requiere campos obligatorios para email y password. Se solucionó mediante el uso de la función `loginGhost()` para iniciar sesión antes de la ejecución del monkey y el smart-monkey.

- Se detectó que después de ejecutar `clearCookies()`, Ghost redireccionaba a la página de inicio de sesión, haciendo fallar la prueba. Se solucionó agregando la función `loginGhost()` dentro de la función `clearCookies()` para asegurar el inicio de sesión luego de borrar las cookies.

- Se detectó que la app Ghost tiene secciones donde no permitían el desplazamiento, haciendo fallar las pruebas. Se solucionó por medio de la adición del atributo `{ensureScrollable: false}` en la función `cy.scrollTo()`.

- Se actualizó la versión de Cypress de `4.2.0` a `4.11.0` para poder usar correctamente `cy.scrollTo(curX, curY, { ensureScrollable: false })`.

- Se detectó que la app Ghost tiene elementos ocultos (`style="display: none;"`) que no permiten la interacción, haciendo fallar las pruebas. Se solucionó mediante la adición del atributo `{force: true}` en la función `dblclick()`.

- Se detectó que en ocasiones el Monkey recargaba una página en edición, lo que provocaba el lanzamiento de un popup de advertencia sobre cambios no guardados. Se solucionó mediante el uso de `win.onbeforeunload = null` dentro de la función `reload()`.

- Se destaca que los puntos mencionados anteriormente **no correspondían a defectos de la app Ghost**, sino a **ajustes en la prueba** para una óptima ejecución.

- Se optimizó la ejecución corriendo las pruebas en paralelo (`monkey` y `smart-monkey`) para mejorar la eficiencia y simular al menos dos usuarios interactuando con la app Ghost.

- Se ejecutó múltiples veces la prueba monkey configurada a **1000 eventos aleatorios** (~55 minutos), logrando el `logEnd` en múltiples ocasiones.

- Se ejecutó múltiples veces la prueba monkey configurada a **1000 eventos aleatorios** (~65 minutos) sin lograr `logEnd`, por lo cual se limitó a **500 eventos aleatorios**.

- Se optimizó la ejecución corriendo las pruebas en modalidad **headless**, reduciendo los tiempos de pruebas (~15 minutos) con los eventos configurados.

### Conclusiones de comportamiento observadas

- El proceso de **inicio de sesión** funcionó correctamente con y sin credenciales explícitas.

- La app Ghost se comportó de manera errática luego de múltiples ejecuciones de limpieza de cookies, quedando congelada en el Dashboard.

- La sección **Dashboard** funcionó correctamente bajo las pruebas de monkey y smart-monkey.

- La sección **Posts** permitió la creación de nuevos posts en múltiples ocasiones, quedando como borradores debido a la aleatoriedad de los eventos.

- La app Ghost se comportó correctamente en **diferentes tamaños de pantalla**, tanto de escritorio como de dispositivos móviles.

- La **barra lateral de navegación** de Ghost respondió adecuadamente a los eventos aleatorios.

- La sección de **Miembros (Members)** funcionó de manera correcta, aunque el monkey no logró crear un nuevo miembro en las pruebas realizadas.

En términos generales, la aplicación Ghost se comportó de manera correcta en las secciones donde el monkey y el smart-monkey lograron interactuar exitosamente.

### Resumen de los pros y contras de las pruebas de Monkey 
Pros:
- Al ejecutar eventos aleatorios en diferentes partes de la página, se simula escenarios inusuales o poco frecuentes.
- Al ejecutar una gran cantidad de acciones de manera repetitiva se puede probar la estabilidad de la app bajo estrés.
- Las pruebas Monkey pueden ejecutarse sin necesidad de conocer todos los flujos de trabajo de la app Ghost.

Contras:Contras:
- Al no seguir un plan definido, las pruebas de Monkey no garantizan que todos las secciones de la app sean probadas de manera sistemática.
- Si se detecta un error, puede ser difícil de replicar debido a la aleatoriedad de los eventos.
- Si no se limitan bien los tipos de eventos, pueden probar funciones o áreas irrelevantes de la aplicación, lo que genera resultados innecesarios.

---

### Ripper Testing - Resultados

Se ejecutó el Ripper sobre la instancia local de Ghost Admin (localhost:2368).
Durante el recorrido, se aplicó un filtro para mantener la navegación únicamente dentro de la URL base, evitando enlaces externos a documentación o plataformas de terceros.

Como resultado, el Ripper identificó y exploró las principales vistas del sistema, generando 13 capturas de pantalla correspondientes a secciones como el Dashboard, Posts, Pages, Tags, Members y Settings.
Se observaron algunas secciones, como "Explorar", que no fueron visitadas automáticamente. Esto se debe a que Ghost Admin es una SPA (Single Page Application), donde ciertos cambios de vista no ocurren a través de enlaces tradicionales, sino mediante actualizaciones dinámicas del contenido sin recargar la página.

Dado que el manejo avanzado de navegación interna de SPAs implicaba una complejidad mayor (capturar cambios de DOM en vivo), se optó por mantener el alcance de la actividad en las vistas principales requeridas.

A diferencia del Monkey Testing en Cypress, donde el comportamiento depende de una semilla aleatoria para controlar la secuencia de eventos, en el Ripper no se utiliza una semilla.

Sin embargo, el Ripper genera resultados consistentes en cada ejecución. Esto se debe a que la herramienta primero lista de manera sistemática los enlaces disponibles en la interfaz, y luego los recorre en un orden fijo.

Como la ABP (Ghost Admin) no ha sufrido cambios durante las pruebas, el conjunto de enlaces disponibles y su orden de exploración han permanecido constantes.

Gracias a esta configuración, cada ejecución del Ripper reproduce exactamente la misma ruta de navegación, generando los mismos nodos y capturas de pantalla en el grafo de estados.

Adicionalmente, se dejó registrado un video donde se observa la navegación a través del grafo generado:
[Ver video](https://uniandes-my.sharepoint.com/:v:/g/personal/d_rojasb_uniandes_edu_co/ESu2nKNUE0hBoVAdwfMIE5EBpFzGWOUad8Q_1_Ns-TisHQ)

De igual forma, las capturas de pantalla tomadas durante la ejecución y el reporte en formato HTML que visualiza el grafo están disponibles en el siguiente link:
https://uniandes-my.sharepoint.com/:f:/g/personal/d_rojasb_uniandes_edu_co/Ervu7cBSls9PsARN-s4VqHABz2la6vKHWJGQyDsWAq5jNA?e=mrlLK7

### Resumen de los pros y contras de las pruebas de RIPuppet

Pros:
- Permite recorrer la aplicación de forma estructurada, identificando las principales vistas del sistema.
- Es útil para reconocer la arquitectura de navegación cuando no conocemos todos los flujos posibles de la aplicación.
- Ayuda a construir grafos de navegación que permiten visualizar el flujo de interacción entre secciones.

Contras:
- No cubren de manera ordenada toda la aplicación, puede quedar información importante sin probar.
- Si no se limitan bien los eventos, pueden terminar explorando otras partes no relacionadas a la ABP.
- No detecta cambios sutiles en el contenido dinámico (como filtros aplicados en una misma vista).
- Puede omitir estados intermedios importantes si no hay cambios estructurales en el DOM.
- La exploración depende de la presencia de enlaces visibles y accesibles; si un flujo requiere eventos especiales, podría no ser detectado.

