# Auditoría pública T0.1 — corte parcial

## Actualización de teclado y formularios

Fecha: 2026-12-11, zona America/La_Paz. Inspección puntual sin autenticación ni envío de datos en el navegador de Orca; no se guardaron capturas ni información personal. Los resultados describen únicamente las secuencias probadas y no acreditan conformidad general.

- En [inicio](https://remax.bo/), escritorio 1440 × 900, escala 1, dos pulsaciones de Tab llevaron sucesivamente a los primeros dos enlaces de navegación; Shift+Tab devolvió el foco al primero. La propiedad CSS `outline-style` del primer enlace devolvió `none`, pero no se verificaron otros indicadores visuales de foco y no se concluye que sea invisible. Una carga inicial mostró página vacía y una recarga posterior sí cargó contenido; no se identificó la causa.
- QA inspeccionó [venta](https://remax.bo/sell), móvil 390 × 844 y escritorio 1440 × 900, escala 1: el primer campo probado tenía etiqueta asociada y era obligatorio. En móvil, Tab llevó al selector siguiente y Shift+Tab regresó al campo; Enter abrió el selector y Escape lo cerró, con `aria-expanded` de `true` a `false` y foco conservado. En escritorio se observó apertura, cierre y foco conservado en el selector. QA no completó ni envió el formulario.
- El árbol accesible expuso nombres genéricos repetidos en varios selectores de venta. Es una posible dificultad de identificación, pendiente de comprobar en contexto y con lector de pantalla. Para nuestro producto se requieren etiquetas descriptivas y únicas, foco visible y pruebas de teclado. No se verificaron flechas, validación de errores, lector de pantalla, el recorrido completo ni otros dispositivos.
- Builder probó [búsqueda](https://remax.bo/search) en escritorio 1440 × 900: seleccionó dos habitaciones, venta y un baño y aplicó los filtros. Orca informó una ruta de venta por ciudad con parámetros de habitaciones, baños, orden y página; esto demuestra la transición observada, no la corrección individual de los inmuebles. En una pestaña nueva, al seleccionar página 2 se informó una URL con filtros y `page=2`, pero la lectura posterior volvió a mostrar `/search`; no se confirma estabilidad ni contenido de esa página.
- En la misma prueba, una recarga mostró una respuesta JSON del endpoint de coordenadas en vez de la interfaz y una navegación posterior produjo resultado ambiguo. Orca rechazó dos clics en «Limpiar filtros» porque la cabecera cubría el control; Atrás devolvió `/search` sin confirmar restauración. No se puede atribuir estos comportamientos al sitio o a la herramienta; persistencia, limpieza y retorno siguen sin verificar. No se enviaron formularios ni se copiaron datos de inmuebles.

## Actualización de flujos, accesibilidad y descubrimiento pasivo

Fecha: 2026-12-11, zona America/La_Paz. La inspección se realizó sin autenticación ni envío de formularios, con el navegador integrado de Orca y viewport de escritorio 1440 × 900, escala 1. Los resultados son puntuales y no demuestran conformidad completa; no se guardaron capturas ni datos de personas.

### Flujos y teclado

- En [búsqueda](https://remax.bo/search), al abrir el selector de ciudades y seleccionar una ciudad pública, la navegación cambió a una ruta de búsqueda por ciudad con parámetros de orden y página. Esto comprueba esa transición únicamente; no se verificaron combinaciones, limpieza, paginación, resultados vacíos ni retorno. Una recarga posterior coincidió con una respuesta de coordenadas, por lo que no se afirma persistencia reproducible del filtro tras recargar.
- QA probó en escritorio: enfocar el botón de búsqueda avanzada y pulsar Enter abrió un elemento `role=dialog`, con `aria-modal=true` y `aria-labelledby`; el foco permaneció en el activador exterior. Con un Tab, pasó a un interruptor exterior sin nombre expuesto en el árbol accesible; Escape cerró el diálogo sin devolver el foco al activador en esa secuencia. No prueba otros navegadores, móvil, Shift+Tab o lector de pantalla. Para nuestro producto: enfocar dentro del modal, contener la navegación mientras esté abierto, nombrar el interruptor, cerrar con Escape y devolver el foco; cubrir con pruebas funcionales.

### Subdominios

Builder consultó pasivamente búsquedas, enlaces y un [índice público de certificados](https://crt.sh/?q=%25.remax.bo&output=json). Un certificado histórico no demuestra servicio activo ni público. En esta muestra:

| Candidato | Resultado observado sin autenticación | Alcance |
|---|---|---|
| `www.remax.bo` | HTTPS respondió 301 hacia la portada de `remax.bo`, que respondió 200. | Alias de la portada; no se identificó landing independiente. |
| `lp.remax.bo` | La verificación TLS falló por discrepancia entre certificado y nombre de host; cliente informó código 60 y HTTP 000. | Detenida la inspección; no se ignoró TLS. Contenido, accesibilidad pública y redirección no confirmados. Solicitar al usuario una URL pública alternativa verificable o acceso seguro apropiado antes de continuar ese punto. |

El índice también devolvió nombres que por su denominación podrían corresponder a administración, correo, calendario, contactos o almacenamiento; no se accedió a ellos ni se presume su disponibilidad o carácter público. El inventario es una muestra pasiva, no exhaustiva.

## Actualización de inspección visual y accesibilidad

Fecha: 2026-12-10, zona America/La_Paz. Método: navegador integrado de Orca, vistas 1440 × 900, 390 × 844 y 320 × 640 píxeles CSS, escala 1; inspección visual puntual, árbol accesible, Tab/Enter/Escape y lectura acotada de propiedades del DOM. Las capturas temporales se examinaron sin incorporarlas al repositorio por contener marcas, fotografías o datos ajenos; no existe evidencia histórica visual conservada. La captura que fallaba previamente funcionó en este intento. La revisión es una muestra, no una auditoría de conformidad ni cubre navegadores y dispositivos reales.

| Superficie | Observación directa y límite | Decisión propuesta para nuestro producto |
|---|---|---|
| [Inicio](https://remax.bo/) 1440 × 900 | Barra superior horizontal; hero centrado sobre imagen oscurecida, cuatro acciones y buscador horizontal. Bajo el hero aparecen tarjetas de navegación. Solo se inspeccionó la zona inicial. | P0: jerarquía clara, acciones y búsqueda accesibles; utilizar identidad, fotografías y textos propios. |
| Inicio 390 × 844 y 320 × 640 | Cabecera compacta con menú; acciones apiladas y buscador en una tarjeta vertical. A 320 × 640 el buscador queda por debajo de la primera pantalla, alcanzable mediante desplazamiento; no se juzgó toda la página. En una medición inicial de 320 × 640, `scrollWidth` coincidió con el ancho del viewport, sin probar todos los estados. | P0: reflujo adaptativo; verificar que controles y resultados sigan accesibles a 320 y 390 píxeles sin desbordamiento inesperado. |
| [Búsqueda](https://remax.bo/search), diálogo avanzado 1440 × 900 y 390 × 844 | En escritorio aparece un diálogo ancho de varias columnas sobre resultados y mapa; en móvil se presenta como panel vertical desplazable. No se verificaron todos los filtros, sus efectos ni el mapa. | P1: diálogo con grupos semánticos, foco gestionado, controles visibles y accesibles, cierre, aplicación y limpieza comprobables con teclado. |
| [Ficha de propiedad](https://remax.bo/propiedad/venta-oficina-cochabamba-centro-120123012-75), 1440 × 900 y 390 × 844 | En escritorio la zona inicial muestra navegación jerárquica, título, imagen grande con miniaturas laterales y controles de galería; en móvil la galería se reorganiza con miniaturas horizontales. Solo se inspeccionó la parte superior; no se probaron contactos ni galería. | P0: galería adaptable con navegación y alternativa textual accesibles; no incorporar fotografías ni datos del inmueble de referencia. |
| [Oficinas](https://remax.bo/offices) y [agentes](https://remax.bo/agents), 1440 × 900 y 390 × 844 | Builder observó hero, filtros y tarjetas, con filtros laterales en escritorio y controles apilados en móvil; no verificó búsqueda, foco ni estados completos. | P0: directorios y filtros adaptables, con datos propios y relaciones comprobables. |
| [Venta](https://remax.bo/sell) y [franquicias](https://remax.bo/franchising), 1440 × 900 y 390 × 844 | Builder observó hero, introducción y formularios por secciones; en móvil el contenido se dispone en una columna. No se completaron ni enviaron formularios. | P1: campos etiquetados, validación y consentimiento; integración solo mediante proveedor autorizado. |

Observaciones de accesibilidad puntuales, no diagnósticos exhaustivos:

- En el inicio, el documento declara `lang=en` aunque el contenido observado está en español. El árbol accesible del botón del menú móvil no expone un nombre; Tab enfocó un botón y Enter abrió la navegación. Escape cerró el menú en la prueba puntual y el foco quedó en `BODY`, sin evidencia de retorno al activador. Reproducir en 320 × 640: cargar inicio, Tab, Enter, Escape, consultar `document.activeElement`. Nuestro menú debe tener nombre, estado y retorno de foco; declarar el idioma real del documento. Falta comprobar otras rutas, orden completo y foco visible.
- QA informó de una inspección independiente en 390 × 844: la [landing de alquiler](https://remax.bo/rent) mostró un título de documento discordante con el propósito de la página y un iframe de formulario sin atributo `title`; no se envió información. Tratarlo como hallazgo puntual a reproducir; nuestro producto debe usar títulos de página coherentes y nombres accesibles para frames.
- Builder informó que el título del documento de la landing de franquicias no correspondía a su contenido; no se probó validación, envío ni foco. Es una observación puntual y refuerza el requisito de títulos coherentes.
- Quedan sin verificar contraste medido, lector de pantalla, zoom al 200 %, orientación, mensajes de error, trampa de foco y flujos completos. No afirmar conformidad WCAG a partir de estas observaciones.

Descubrimiento pasivo coordinado con Builder y QA: las búsquedas indexadas y enlaces conocidos no identificaron un subdominio web público independiente verificable; esto no demuestra inexistencia. La consulta pasiva a un índice público de certificados agotó el tiempo de espera de 20 s, sin concluir si existen otros nombres. Solo se consideran candidatos con evidencia de acceso público; sin explorar intranets ni evadir controles. En la consulta inicial el visor textual no permitió confirmar el contenido de `/sell` y `/franchising`; Builder las inspeccionó posteriormente en Orca como se indica en la tabla. Siguen pendientes el teclado, foco, validación y comportamiento de sus formularios, sin enviar datos a la referencia.

Registro histórico inicial del 2026-12-10, zona America/La_Paz, base `f8820be`. Las observaciones y pendientes de este bloque reflejan ese momento; las actualizaciones posteriores aparecen arriba. Referencia de UX, no licencia para reutilizar contenido. No se accedió a cuentas, áreas privadas ni se enviaron formularios.

## Método y límites

Se consultaron el navegador integrado de Orca (árbol de accesibilidad y acciones) y resultados públicos indexados del buscador web. Las observaciones directas son puntuales, sujetas a cambios del sitio y no prueban que todos los flujos funcionen. Dos intentos de captura en Orca devolvieron `CDP error (Page.captureScreenshot): Screenshot timed out — the browser page did not draw a frame`. Se aplicó viewport móvil 390 × 844, escala 1, pero sin imagen no se pudo evaluar composición visual, tamaños ni desbordes. La revisión de escritorio también queda incompleta. No se guardaron imágenes ni datos personales.

Todas las consultas de la tabla se realizaron el 2026-12-10. No se conservaron snapshots ni copias sanitizadas de los resultados indexados: las observaciones históricas **no son reproducibles de forma independiente** con los artefactos disponibles. Los enlaces permiten repetir consultas actuales, pero su contenido puede haber cambiado. La referencia a perfiles individuales se elimina por privacidad; la evidencia previamente consultada queda anonimizada y no es verificable a nivel individual.

Descubrimiento de subdominios: consultas web `site:*.remax.bo -www inmobiliaria Bolivia` y variantes relacionadas con las landings, y enlaces accesibles de la portada. No se identificó ningún subdominio público independiente verificable en esta muestra; esto **no prueba que no existan**. Los perfiles y rutas encontrados están bajo `remax.bo`. Quedan pendientes otras fuentes públicas y subdominios que se descubran; no explorar servicios privados o detrás de login ni eludir WAF.

## Inventario y evidencia

| Superficie y fuente | Método | Resultado y límites |
|---|---|---|
| [Inicio](https://remax.bo/) | Orca, navegación y snapshot accesible | Cabecera con navegación, buscador por texto y ciudad, operaciones, enlaces a agentes y oficinas por región, bloques temáticos y pie social. Jerarquía visual y responsive no verificadas. |
| [Búsqueda](https://remax.bo/search) | Orca, snapshot y apertura de «Más opciones» | Controles de ciudad, zona, texto, precio, habitaciones y orden; tarjetas, paginación, mapa y diálogo de filtros. No se verificó combinación, persistencia de filtros ni resultados vacíos. |
| [Detalle de propiedad](https://remax.bo/propiedad/venta-oficina-cochabamba-centro-120123012-75) | Resultado indexado; no inspección visual | Título, identificador, estado, tipo, precio, ubicación, descripción, características y contacto. Datos del anuncio no se copian. |
| [Oficina](https://remax.bo/offices/detail/remax-urban) | Resultado indexado; no inspección visual | Presentación, contacto, agentes, propiedades y mapa. No se guardan datos de personas. |
| Perfil de agente anonimizado; punto de partida: [directorio público](https://remax.bo/agents) | Resultado indexado de un perfil individual, no conservado; no inspección visual | Se observó presentación y propiedades asociadas. El perfil concreto no se identifica ni puede reproducirse históricamente; falta comprobar un perfil actual sin registrar datos personales. |
| [Landing de alquiler](https://remax.bo/rent) | Resultado indexado; no inspección visual | Mensaje de captación y formulario; no se probó su envío. |
| [Directorio de agentes](https://remax.bo/agents), [oficinas](https://remax.bo/offices), [vender](https://remax.bo/sell), [franquicia](https://remax.bo/franchising), [contacto](https://remax.bo/contact) | Enlaces observados en snapshot de inicio | Rutas descubiertas; contenido y flujos sin inspeccionar. |

## Matriz de patrones y criterios propuestos

Las prioridades y criterios son decisiones propuestas para nuestro producto, no afirmaciones sobre el sitio de referencia. P0: primer recorrido público; P1: iteración posterior.

| Patrón | Evidencia | Prioridad y criterio verificable |
|---|---|---|
| Navegación, intención y ciudad | Inicio, observación directa | P0: navegación accesible y búsqueda por operación/ciudad con etiquetas; controles utilizables con teclado y móvil. |
| Buscador y listado | Búsqueda, observación directa | P0: filtros combinables, URL reproducible, orden/paginación estables; pruebas de vacío, error y datos ausentes. |
| Filtros avanzados | Búsqueda, botón «Más opciones» abierto | P1: operación, categoría, estado, precio, ubicación, tipo, habitaciones, baños, estacionamientos y características en diálogo accesible; aplicar y limpiar con pruebas. La referencia también muestra filtros de piso, antigüedad y código, a priorizar posteriormente. |
| Tarjeta de propiedad | Búsqueda, snapshot directo | P0: operación/estado, tipo, precio y moneda, ubicación, superficies y métricas disponibles; imagen ficticia o autorizada y alternativa textual. |
| Mapa | Búsqueda, snapshot directo: marcadores, zoom, satélite, dibujo y limpieza | P1: puerto de proveedor y alternativa de lista accesible; sin prometer paridad hasta integrar y probar proveedor. No se verificó interacción de mapa. |
| Ficha de propiedad | Contenido indexado de detalle | P0: precio, características, ubicación y contacto configurado; faltantes explícitos, 404 y prueba de integración. Galería y mapa requieren inspección adicional. |
| Oficina y agente | Contenido indexado de oficina y agente | P0: perfiles y relaciones a inmuebles con datos ficticios, rutas y 404 probadas; contacto solo si está configurado. |
| Captación | Landing indexada | P1: formulario accesible y validación en servidor; consentimiento y envío deshabilitado hasta configurar proveedor. No enviar datos a la referencia. |
| Marca y contenido | Decisión arquitectónica del proyecto | P0: nombre, colores, tipografía, logotipo, contactos y módulos configurables; assets y textos originales o autorizados. Nunca copiar personas, marcas ni inmuebles de referencia. |

Observación funcional adicional: al pulsar el primer botón temático «Ver más» de la portada, la pestaña terminó en `/search` con parámetro `property_category_id=2`. No se verificó qué categoría representa ni la corrección de los resultados; no depender de esos identificadores externos.

## Bloqueos y siguientes pasos

1. **Captura visual:** en la primera revisión Orca no pudo dibujar el frame en dos intentos; en la actualización posterior sí funcionó. Sigue pendiente ampliar la inspección de páginas y estados; no se afirma que el fallo histórico fuera WAF o falta de permiso.
2. **Cobertura pendiente:** inspeccionar directamente detalle, directorios, perfiles, landings y cada subdominio público que se encuentre; registrar URL, fecha, método y evidencia. Verificar flujos con datos no personales, sin enviar formularios reales.
3. **Accesibilidad pendiente:** probar foco, teclado, tamaños y estados; el árbol por sí solo no demuestra cumplimiento.
4. **Integración bloqueada:** `main` contiene el bootstrap y GitHub muestra una regla para `main`, según coordinación. Los checks concretos y el comportamiento de la protección requieren verificación antes de integrar. La auditoría visual sigue pendiente.
