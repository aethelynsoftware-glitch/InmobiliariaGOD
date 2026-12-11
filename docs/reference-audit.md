# T0.1 · Registro histórico parcial

Los cortes del 10 y 11 de diciembre de 2026 documentan lo que el equipo observó entonces. Se conservan las notas, sin capturas ni copias sanitizadas que permitan reproducir de forma independiente los hallazgos. T0.1 permanece incompleta. Por instrucción vigente, la investigación externa está suspendida. Los criterios propuestos se evalúan en el prototipo local de diseño propio white-label.

## Actualización de flujos, accesibilidad y descubrimiento pasivo

Fecha: 2026-12-11, zona America/La_Paz. La inspección se realizó sin autenticación ni envío de formularios, con el navegador integrado de Orca y viewport de escritorio 1440 × 900, escala 1. Los resultados son puntuales y no demuestran conformidad completa; no se guardaron capturas ni datos de personas.

### Flujos y teclado

- En búsqueda, al abrir el selector de ciudades y seleccionar una ciudad pública, la navegación cambió a una ruta de búsqueda por ciudad con parámetros de orden y página. Esto comprueba esa transición únicamente; no se verificaron combinaciones, limpieza, paginación, resultados vacíos ni retorno. Una recarga posterior coincidió con una respuesta de coordenadas, por lo que no se afirma persistencia reproducible del filtro tras recargar.
- QA probó en escritorio: enfocar el botón de búsqueda avanzada y pulsar Enter abrió un elemento `role=dialog`, con `aria-modal=true` y `aria-labelledby`; el foco permaneció en el activador exterior. Con un Tab, pasó a un interruptor exterior sin nombre expuesto en el árbol accesible; Escape cerró el diálogo sin devolver el foco al activador en esa secuencia. No prueba otros navegadores, móvil, Shift+Tab o lector de pantalla. Para nuestro producto: enfocar dentro del modal, contener la navegación mientras esté abierto, nombrar el interruptor, cerrar con Escape y devolver el foco; cubrir con pruebas funcionales.

### Subdominios

Builder consultó pasivamente búsquedas, enlaces y un índice público de certificados. Un certificado histórico no demuestra servicio activo ni público. En esta muestra:

| Candidato | Resultado observado sin autenticación | Alcance |
|---|---|---|
| Alias de portada | HTTPS respondió 301 hacia la portada, que respondió 200. | No se identificó una landing independiente. |
| Posible landing | El cliente notificó código 60 y HTTP 000 por discrepancia entre certificado y host. | La inspección se detuvo sin eludir TLS. El contenido, el acceso público y la redirección quedaron sin confirmar. |

El índice también devolvió nombres que por su denominación podrían corresponder a administración, correo, calendario, contactos o almacenamiento; no se accedió a ellos ni se presume su disponibilidad o carácter público. El inventario es una muestra pasiva, no exhaustiva.

## Actualización de inspección visual y accesibilidad

Fecha: 2026-12-10, zona America/La_Paz. Método: navegador integrado de Orca, vistas 1440 × 900, 390 × 844 y 320 × 640 píxeles CSS, escala 1; inspección visual puntual, árbol accesible, Tab/Enter/Escape y lectura acotada de propiedades del DOM. Las capturas temporales se examinaron sin incorporarlas al repositorio por contener marcas, fotografías o datos ajenos; no existe evidencia histórica visual conservada. La captura que fallaba previamente funcionó en este intento. La revisión es una muestra, no una auditoría de conformidad ni cubre navegadores y dispositivos reales.

| Superficie | Observación directa y límite | Decisión propuesta para nuestro producto |
|---|---|---|
| Inicio 1440 × 900 | Barra superior horizontal; hero centrado sobre imagen oscurecida, cuatro acciones y buscador horizontal. Bajo el hero aparecen tarjetas de navegación. Solo se inspeccionó la zona inicial. | P0: jerarquía clara, acciones y búsqueda accesibles; utilizar identidad, fotografías y textos propios. |
| Inicio 390 × 844 y 320 × 640 | Cabecera compacta con menú; acciones apiladas y buscador en una tarjeta vertical. A 320 × 640 el buscador queda por debajo de la primera pantalla, alcanzable mediante desplazamiento; no se juzgó toda la página. En una medición inicial de 320 × 640, `scrollWidth` coincidió con el ancho del viewport, sin probar todos los estados. | P0: reflujo adaptativo; verificar que controles y resultados sigan accesibles a 320 y 390 píxeles sin desbordamiento inesperado. |
| Búsqueda, diálogo avanzado 1440 × 900 y 390 × 844 | En escritorio aparece un diálogo ancho de varias columnas sobre resultados y mapa; en móvil se presenta como panel vertical desplazable. No se verificaron todos los filtros, sus efectos ni el mapa. | P1: diálogo con grupos semánticos, foco gestionado, controles visibles y accesibles, cierre, aplicación y limpieza comprobables con teclado. |
| Ficha de propiedad, 1440 × 900 y 390 × 844 | En escritorio la zona inicial muestra navegación jerárquica, título, imagen grande con miniaturas laterales y controles de galería; en móvil la galería se reorganiza con miniaturas horizontales. Solo se inspeccionó la parte superior; no se probaron contactos ni galería. | P0: galería adaptable con navegación y alternativa textual accesibles; no incorporar fotografías ni datos del inmueble de referencia. |
| Oficinas y agentes, 1440 × 900 y 390 × 844 | Builder observó hero, filtros y tarjetas, con filtros laterales en escritorio y controles apilados en móvil; no verificó búsqueda, foco ni estados completos. | P0: directorios y filtros adaptables, con datos propios y relaciones comprobables. |
| Venta y franquicias, 1440 × 900 y 390 × 844 | Builder observó hero, introducción y formularios por secciones; en móvil el contenido se dispone en una columna. No se completaron ni enviaron formularios. | P1: campos etiquetados, validación y consentimiento; integración solo mediante proveedor autorizado. |

Observaciones de accesibilidad puntuales, no diagnósticos exhaustivos:

- En el inicio, el documento declara `lang=en` aunque el contenido observado está en español. El árbol accesible del botón del menú móvil no expone un nombre; Tab enfocó un botón y Enter abrió la navegación. Escape cerró el menú en la prueba puntual y el foco quedó en `BODY`, sin evidencia de retorno al activador. En 320 × 640, la secuencia histórica fue cargar el inicio, pulsar Tab, Enter y Escape y consultar `document.activeElement`. Nuestro menú debe tener nombre, estado y retorno de foco; declarar el idioma real del documento. Otras rutas, el orden completo y el foco visible quedaron sin comprobar.
- QA informó de una inspección independiente en 390 × 844: la landing de alquiler mostró un título de documento discordante con el propósito de la página y un iframe de formulario sin atributo `title`; no se envió información. El hallazgo se limita a esa muestra; nuestro producto debe usar títulos de página coherentes y nombres accesibles para frames.
- Builder informó que el título del documento de la landing de franquicias no correspondía a su contenido; no se probó validación, envío ni foco. Es una observación puntual y refuerza el requisito de títulos coherentes.
- Quedan sin verificar contraste medido, lector de pantalla, zoom al 200 %, orientación, mensajes de error, trampa de foco y flujos completos. No afirmar conformidad WCAG a partir de estas observaciones.

Descubrimiento pasivo coordinado con Builder y QA: las búsquedas indexadas y enlaces conocidos no identificaron un subdominio web público independiente verificable; esto no demuestra inexistencia. La consulta pasiva a un índice público de certificados agotó el tiempo de espera de 20 s, sin concluir si existen otros nombres. Solo se consideran candidatos con evidencia de acceso público; sin explorar intranets ni evadir controles. En la consulta inicial el visor textual no permitió confirmar el contenido de las páginas de venta y franquicias; Builder las inspeccionó posteriormente en Orca como se indica en la tabla. El teclado, el foco, la validación y el comportamiento de esos formularios quedaron sin verificar.

Fecha: 2026-12-10, zona America/La_Paz. Base del proyecto: `f8820be`. Referencia de UX, no licencia para reutilizar contenido. No se accedió a cuentas, áreas privadas ni se enviaron formularios.

## Método y límites

Se consultaron el navegador integrado de Orca (árbol de accesibilidad y acciones) y resultados públicos indexados del buscador web. Las observaciones directas son puntuales, sujetas a cambios del sitio y no prueban que todos los flujos funcionen. Dos intentos de captura en Orca devolvieron `CDP error (Page.captureScreenshot): Screenshot timed out — the browser page did not draw a frame`. Se aplicó viewport móvil 390 × 844, escala 1, pero sin imagen no se pudo evaluar composición visual, tamaños ni desbordes. La revisión de escritorio también queda incompleta. No se guardaron imágenes ni datos personales.

Todas las consultas de la tabla se realizaron el 2026-12-10. No se conservaron snapshots ni copias sanitizadas de los resultados indexados: las observaciones históricas **no son reproducibles de forma independiente** con los artefactos disponibles. La referencia a perfiles individuales se elimina por privacidad; la evidencia previamente consultada queda anonimizada y no es verificable a nivel individual.

El descubrimiento inicial se basó en búsquedas indexadas y enlaces de la portada. Los perfiles y rutas encontrados pertenecían al mismo sitio. En esa muestra no se verificó un servicio público independiente. La cobertura fue parcial y excluyó servicios privados o autenticados. No se eludieron controles de acceso.

## Inventario y evidencia

| Superficie y fuente | Método | Resultado y límites |
|---|---|---|
| Inicio | Orca, navegación y snapshot accesible | Cabecera con navegación, buscador por texto y ciudad, operaciones, enlaces a agentes y oficinas por región, bloques temáticos y pie social. Jerarquía visual y responsive no verificadas. |
| Búsqueda | Orca, snapshot y apertura de «Más opciones» | Controles de ciudad, zona, texto, precio, habitaciones y orden; tarjetas, paginación, mapa y diálogo de filtros. No se verificó combinación, persistencia de filtros ni resultados vacíos. |
| Detalle de propiedad | Resultado indexado; no inspección visual | Título, identificador, estado, tipo, precio, ubicación, descripción, características y contacto. Datos del anuncio no se copian. |
| Oficina | Resultado indexado; no inspección visual | Presentación, contacto, agentes, propiedades y mapa. No se guardan datos de personas. |
| Perfil de agente anonimizado, localizado desde el directorio público | Resultado indexado de un perfil individual, no conservado; no inspección visual | Se observó presentación y propiedades asociadas. El perfil concreto no se identifica ni puede reproducirse históricamente. |
| Landing de alquiler | Resultado indexado; no inspección visual | Mensaje de captación y formulario; no se probó su envío. |
| Directorio de agentes, oficinas, vender, franquicia, contacto | Enlaces observados en snapshot de inicio | Rutas descubiertas; contenido y flujos sin inspeccionar. |

## Matriz de patrones y criterios propuestos

Las prioridades y criterios son decisiones propuestas para nuestro producto, no afirmaciones sobre el sitio de referencia. P0: primer recorrido público; P1: iteración posterior.

| Patrón | Evidencia | Prioridad y criterio verificable |
|---|---|---|
| Navegación, intención y ciudad | Inicio, observación directa | P0: navegación accesible y búsqueda por operación/ciudad con etiquetas; controles utilizables con teclado y móvil. |
| Buscador y listado | Búsqueda, observación directa | P0: filtros combinables, URL reproducible, orden/paginación estables; pruebas de vacío, error y datos ausentes. |
| Filtros avanzados | Búsqueda, botón «Más opciones» abierto | P1: operación, categoría, estado, precio, ubicación, tipo, habitaciones, baños, estacionamientos y características en diálogo accesible; aplicar y limpiar con pruebas. La muestra también incluía filtros de piso, antigüedad y código, a priorizar posteriormente. |
| Tarjeta de propiedad | Búsqueda, snapshot directo | P0: operación/estado, tipo, precio y moneda, ubicación, superficies y métricas disponibles; imagen ficticia o autorizada y alternativa textual. |
| Mapa | Búsqueda, snapshot directo: marcadores, zoom, satélite, dibujo y limpieza | P1: puerto de proveedor y alternativa de lista accesible; sin prometer paridad hasta integrar y probar proveedor. No se verificó interacción de mapa. |
| Ficha de propiedad | Contenido indexado de detalle | P0: precio, características, ubicación y contacto configurado; faltantes explícitos, 404 y prueba de integración. Las interacciones de galería y mapa quedaron sin verificar. |
| Oficina y agente | Contenido indexado de oficina y agente | P0: perfiles y relaciones a inmuebles con datos ficticios, rutas y 404 probadas; contacto solo si está configurado. |
| Captación | Landing indexada | P1: formulario accesible y validación en servidor; consentimiento y envío deshabilitado hasta configurar proveedor. Las pruebas locales usan datos ficticios. |
| Marca y contenido | Decisión arquitectónica del proyecto | P0: nombre, colores, tipografía, logotipo, contactos y módulos configurables; assets y textos originales o autorizados. Nunca copiar personas, marcas ni inmuebles de referencia. |

Observación funcional adicional: al pulsar el primer botón temático «Ver más» de la portada, se abrió el listado de búsqueda con la categoría 2 como parámetro. No se verificó qué categoría representa ni la corrección de los resultados; no depender de esos identificadores externos.

## Límites y seguimiento local

La causa de los dos fallos de captura iniciales quedó sin determinar. El intento posterior funcionó. La cobertura histórica de páginas, perfiles, subdominios, estados y formularios quedó incompleta. La discrepancia TLS del candidato sigue siendo un hallazgo histórico. El alcance vigente se limita a los archivos locales y a las pruebas en loopback.

En el producto propio siguen pendientes la revisión visual y las pruebas de foco, teclado, tamaños y estados. El árbol accesible por sí solo no demuestra conformidad. El estado de los PR, las condiciones de protección de `main` y los requisitos de integración se registran en `STATUS.md`.
