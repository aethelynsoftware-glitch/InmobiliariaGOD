# Auditoría pública T0.1 — corte parcial

Fecha: 2026-12-10, zona America/La_Paz. Base del proyecto: `f8820be`. Referencia de UX, no licencia para reutilizar contenido. No se accedió a cuentas, áreas privadas ni se enviaron formularios.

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

1. **Captura visual bloqueada:** Orca no pudo dibujar el frame en dos intentos. Se necesita un navegador/acceso de inspección visual funcional o asistencia del usuario para completar capturas sin datos personales y evaluar escritorio/móvil. No se afirma que sea un WAF ni falta de permiso del sitio.
2. **Cobertura pendiente:** inspeccionar directamente detalle, directorios, perfiles, landings y cada subdominio público que se encuentre; registrar URL, fecha, método y evidencia. Verificar flujos con datos no personales, sin enviar formularios reales.
3. **Accesibilidad pendiente:** probar foco, teclado, tamaños y estados; el árbol por sí solo no demuestra cumplimiento.
4. **Integración bloqueada:** `origin` y `main` documental existen; la cuenta puede escribir pero carece de administración y la consulta de protección de rama respondió HTTP 404. Se necesita que una persona administradora configure y confirme protección, revisiones y checks antes de integrar. La auditoría visual sigue pendiente.
