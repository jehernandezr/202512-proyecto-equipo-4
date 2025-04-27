# Informe de Actividad - Semana 4

> [!CAUTION]
> **Importante:** Recuerden que las entregas deben ser autocontenidas, es decir, solamente se calificará el contenido que se incluido en el repositorio del equipo. En caso de tener archivos multimedia, utilicen un gestor de contenidos (_Google Drive, YouTube, etc._) donde se evidencie la última fecha de edición y agreguen los enlaces al informe.

## Participantes

| Nombre Completo            | Correo Electrónico            |
|----------------------------|-------------------------------|
| Daniela Rojas Bedoya       | d.rojasb@uniandes.edu.co      |
| Daniel Serna Osorio        | d.sernao@uniandes.edu.co      |
| Fernando Parra Villareal   | f.parrav@uniandes.edu.co      |
| Jonatan Hernandez Rubio    | je.hernandezr@uniandes.edu.co |

---

## Enlaces y Referencias
> [!NOTE]
> Liste todos los enlaces que consideren relevantes o necesarios para el informe.

| Recurso                    | Enlace                        |
|----------------------------|-------------------------------|
| Estrategia de pruebas      |                               |
| Video                      |                               |

---

## Informe Actividades

> [!NOTE]
> Describa brevemente las actividades realizadas durante la semana, los logros alcanzados y cualquier desafío encontrado.

|Actividades de la semana| Fecha |
|---|---|
|Revisión de calificación y comentarios del trabajo de la semana 3|  21/04/2025|
|Identificación de objetivos de la semana 04| Lunes 21/04/2025|
|Corrección de objetivos y comentarios de documento Estrategia de Pruebas|  22/04/2025|
|Ejecución de Monkey y Ripper|  22/04/2025 |
|Corrección de TNT y Distribución de Esfuerzo del documento Estrategia de pruebas |  24/04/2025|
|Ajustes a Monkey y Ripper|24/04/2025 - 27/04/2025|
|Análisis de resultados de Monkey y Ripper| 27/04/2025|
|Video de corrección de la Estrategia de Pruebas y Pros y Contras de las pruebas de reconocimiento|  27/04/2025 |

---

### Monkey Testing - Resultados

---

### Ripper Testing - Resultados

Se ejecutó el Ripper sobre la instancia local de Ghost Admin (localhost:2368).
Durante el recorrido, se aplicó un filtro para mantener la navegación únicamente dentro de la URL base, evitando enlaces externos a documentación o plataformas de terceros.

Como resultado, el Ripper identificó y exploró las principales vistas del sistema, generando 13 capturas de pantalla correspondientes a secciones como el Dashboard, Posts, Pages, Tags, Members y Settings.
Se observaron algunas secciones, como "Explorar", que no fueron visitadas automáticamente. Esto se debe a que Ghost Admin es una SPA (Single Page Application), donde ciertos cambios de vista no ocurren a través de enlaces tradicionales, sino mediante actualizaciones dinámicas del contenido sin recargar la página.

Dado que el manejo avanzado de navegación interna de SPAs implicaba una complejidad mayor (capturar cambios de DOM en vivo), se optó por mantener el alcance de la actividad en las vistas principales requeridas.

Adicionalmente, se dejó registrado un video donde se observa la navegación a través del grafo generado:
[Ver video](https://uniandes-my.sharepoint.com/:v:/g/personal/d_rojasb_uniandes_edu_co/ESu2nKNUE0hBoVAdwfMIE5EBpFzGWOUad8Q_1_Ns-TisHQ)

De igual forma, las capturas de pantalla tomadas durante la ejecución y el reporte en formato HTML que visualiza el grafo están disponibles en el repositorio, bajo la ruta:
actividades/actividad-semana-4/resultados-de-ejecucion/misw-4103-ripper

---

### El resumen de los pros y los contras de las herramientas para pruebas de reconocimiento

Pros:

- Nos permiten encontrar errores que en pruebas normales sería difícil detectar.

- Sirven para validar cómo se comporta el sistema ante eventos inesperados o escenarios raros.

- Son útiles cuando no conocemos todos los flujos posibles de la aplicación.

Contras:

- No cubren de manera ordenada toda la aplicación, puede quedar información importante sin probar.

- Los errores que aparecen a veces son poco expresivos.

- Si no se limitan bien los eventos, pueden terminar probando cosas poco útiles.
