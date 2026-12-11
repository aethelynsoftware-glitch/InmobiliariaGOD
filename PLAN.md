# Plan de plataforma inmobiliaria

Fecha de inicio: 2026-12-10. Estado: planificación; ninguna fase terminada.

## Objetivo de producto

Crear una plataforma inmobiliaria modular, accesible y personalizable para Bolivia con diseño propio white-label. Cada agencia podrá configurar su identidad visual, sus vías públicas de contacto y los módulos que ofrece. Usar textos y recursos propios o autorizados y datos ficticios en las candidatas locales.

La investigación pública de diciembre de 2026 es un antecedente histórico. Identificó patrones de búsqueda por intención y ciudad, llamadas a la acción, fichas con precio y atributos, relaciones entre oficinas, agentes e inmuebles y páginas de captación. La cobertura fue parcial y la evidencia conservada no permite reproducir las observaciones de forma independiente. La investigación externa está suspendida por instrucción vigente. Los criterios de diseño y sus pruebas se aplican al proyecto local.

## Autocrítica para T1

La investigación histórica observó la búsqueda por ciudad y el listado. La evidencia sobre fichas, perfiles y captación proviene principalmente de contenido indexado. Conservamos la búsqueda por operación y ciudad, las fichas y la captación adaptable a la agencia. Cada despliegue podrá habilitar los directorios según los agentes y oficinas que realmente publique. Se descartan las franquicias, el modelo de portal masivo y las dependencias de terceros innecesarias para consultar el catálogo.

En el bootstrap, la portada técnica solo tenía metadatos generales. La revisión inicial identificó como pendientes los títulos por ficha, la descripción y la respuesta 404 para inmuebles ausentes. El enlace de salto cubre el acceso al contenido principal. Queda por verificar el recorrido de teclado, el foco y los errores de formulario. Las pruebas iniciales de portada y arranque dejaron pendientes los resultados vacíos, la carga, los fallos y los filtros combinados. En operación faltan decisiones de alojamiento, dominio y proveedores. La captación real requiere consentimiento y un destino autorizado.

## Decisiones de arquitectura

- Monorepo npm: `apps/web` con Next.js App Router, React y TypeScript; `packages/domain` para tipos y reglas puras; `packages/ui` para componentes compartidos; `packages/config` para configuración y tema; `docs/` para decisiones e investigación. Versiones estables compatibles, fijadas en lockfile por Builder. Node LTS fijado y documentado.
- Modular monolith inicialmente, con límites por dominio: catálogo y búsqueda, propiedades, agentes y oficinas, captación, identidad y sesiones, disponibilidad/reservas, pagos y configuración de marca. UI no accede directamente a persistencia o proveedores; puertos y adaptadores intercambiables. Un único despliegue inicial; no anticipar microservicios.
- Rutas públicas previstas: `/`, `/propiedades`, `/propiedades/[slug]`, `/oficinas`, `/oficinas/[slug]`, `/agentes`, `/agentes/[slug]` y landings configurables. Datos iniciales exclusivamente ficticios. SEO, teclado, semántica y diseño adaptable desde el inicio.
- Contratos iniciales: `Money { amountMinor: number; currency: 'BOB' | 'USD' }` con enteros seguros; `Listing { id, slug, title, operation, propertyType, status, price, city, areaM2?, bedrooms?, bathrooms?, imageUrls[], agentId?, officeId? }`; `operation: 'sale' | 'rent' | 'anticretico'`; ausencia de valores representada por `null` u omisión documentada. Contratos son propuesta, validados en cada PR; jamás convertir monedas implícitamente. Filtros serializables en URL, paginación y orden estables.
- En el primer incremento de configuración, la portada de Next usaba únicamente `brandConfig.name`. El portal candidato aplica el tema a las rutas públicas. Este primer incremento del contrato público admite un nombre, colores de fondo, texto y acento, una familia tipográfica de sistema y dos opciones de presentación (directorio y captación). El build toma la identidad de `packages/config/brand.json`; el parser valida el documento al cargar el módulo. Los pares texto/fondo y acento/fondo deben alcanzar 4,5:1. El botón invierte acento y fondo. Cada despliegue usa una identidad. El aislamiento de datos entre clientes exigiría autorización y persistencia independientes de este contrato.
- Queda pendiente definir y probar el logotipo como recurso local autorizado con texto alternativo, y el contacto como canal institucional aprobado con validación de destino. El esquema actual rechaza ambos campos.
- Mapas, mensajería, reservas y pagos quedan desactivados hasta decidir proveedores, credenciales y controles operativos. Habilitar la presentación de captación solo permite mostrar contenido. Stripe legado queda sin cobros.
- Persistencia y proveedores: PostgreSQL previsto; repositorios con interfaces, migraciones versionadas y seeds idempotentes no destructivos. Proveedores de mapas y mensajería no elegidos; interfaz y estados sin configurar antes de cualquier integración real. Las claves no entran al repositorio.
- Seguridad desde su introducción: cookies `HttpOnly`, `Secure` en HTTPS y `SameSite` apropiado, CSRF en operaciones autenticadas, rotación y revocación de refresh tokens; validación servidor, autorización por recurso/tenant y limitación de abuso. Idempotencia persistente por operación y transacciones/restricciones para disponibilidad atómica. Pagos nuevos solo mediante proveedor QR mock; Stripe legado sin nuevos cobros. No activar flujos críticos hasta demostrar integración y concurrencia.

## Fases y tareas atómicas

Toda tarea va en rama y worktree propios desde `main`, mediante PR; solo la inicialización de estos dos documentos está exceptuada. No realizar pushes directos a `main`. Antes de abrir worktree comprobar estado y base; no tocar trabajo ajeno. Registrar dependencias, archivos compartidos y conflictos. Cada PR actualiza `STATUS.md` en coordinación; resolver ese archivo al final contra la base actual, sin sobrescribir avances.

### 0. Investigación histórica y bootstrap

**T0.1 — Investigación pública histórica (suspendida e incompleta).** Sin dependencias. El registro parcial en `docs/reference-audit.md` distingue observaciones directas, resultados indexados y límites de la muestra. El alcance original incluía páginas, componentes, navegación móvil y de escritorio y subdominios. La cobertura y los criterios de aceptación originales siguen pendientes.

**T0.2 — Bootstrap técnico.** Dependencias: documentos iniciales. Objetivo: raíz, `apps/web`, `packages/{domain,ui,config}`, `docs/`, CI y `.gitignore`. Crear workspace mínimo con scripts `lint`, `typecheck`, `build`, `test`; página neutra accesible y prueba de comportamiento básica; fijar versiones y lockfile, documentar Node y comandos. Sin secretos, servicios externos ni funcionalidades simuladas que aparenten funcionar. Aceptación: instalación limpia y scripts correctos desde raíz; CI reproduce comandos; estructura modular y marca neutral. Pruebas: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`; prueba de arranque/HTTP si corresponde. PR exclusivamente de bootstrap y actualización de estado.

### 1. Experiencia pública con datos ficticios

La candidata reúne la configuración por despliegue, las reglas de búsqueda, los componentes públicos y el puerto de captación. El portal y la demo de agencia conectan componentes en ramas locales. Ambos están fuera de `main` y pendientes de aprobación como producto y de validación visual y de teclado. El adaptador de captación solo simula la entrega. La inyección de proveedores reales requiere autorización expresa.

**T1.1 — Configuración y UI (abierta).** Depende de T0.2. `packages/config`, `packages/ui`, pruebas. Contratos `BrandConfig`, tema validado y componentes accesibles de navegación, botones, formularios y tarjetas. Aceptación: cambio de tema sin tocar componentes; estados de foco/error y responsive. La candidata prueba las cuatro combinaciones de opciones en SSR. Directorio activo comunica que el módulo está pendiente; captación activa comunica la ausencia de canal autorizado. QA debe verificar apariencia, adaptación, foco y teclado reales antes del cierre.

**T1.2 — Dominio y búsqueda.** Depende de T0.2. `packages/domain`, adaptador de datos ficticios y pruebas. Tipos de listado y `SearchQuery` con operación, ciudad, tipo, precio, página y orden; validación y normalización de filtros. Aceptación: URL reproducible, resultados estables, cero resultados y datos faltantes explícitos. Pruebas de filtros combinados, límites y paginación.

**T1.3 — Inicio y resultados.** Depende de T0.1, T1.1 y T1.2 para su cierre. El prototipo local puede avanzar mientras la investigación externa esté suspendida. T1.3 y la fase de experiencia pública siguen abiertas mientras T0.1 esté incompleta. `apps/web` y pruebas. Inicio con buscador, secciones configurables y resultados con tarjetas; filtros, carga, vacío y error. Aceptación: búsqueda navegable por teclado, adaptable y enlace compartible. Pruebas de integración de búsqueda y navegación.

**T1.4 — Detalle y directorios.** Depende de T1.1 y T1.2. Páginas de propiedad, oficina y agente con contenido ficticio, relaciones y 404. Aceptación: información esencial, enlaces, datos faltantes y metadatos; sin contacto real fingido. Pruebas de rutas, 404 y relaciones.

**T1.5 — Captación.** Depende de T1.4. Formulario accesible y puerto `LeadRepository` con adaptador de prueba; no enviar mensajes reales sin proveedor y autorización. Aceptación: validación servidor, consentimiento y estados claros; ningún dato personal en logs. Pruebas de validación, duplicados e integración del puerto.

### 2. Backend y operaciones

T2.1 persistencia y migraciones idempotentes no destructivas; T2.2 identidad, autorización, sesiones y CSRF; T2.3 disponibilidad con transacciones y concurrencia; T2.4 puerto de pagos y QR mock con idempotencia; T2.5 proveedores reales solo con configuración, credenciales y decisiones de producto explícitas. Cada una requiere especificación atómica y PR antes de implementación. Stripe permanece legado sin crear cobros. Mapas reales quedan bloqueados hasta seleccionar proveedor y obtener sus requisitos de acceso.

## Cierre y QA & Release

Ninguna fase se cierra sin evidencia de `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` y pruebas de integración pertinentes sobre el commit revisado. Registrar versiones, comandos y resultados, sin secretos ni datos personales. QA verifica responsive, teclado, configuración white-label, estados vacíos/error, enlaces y accesibilidad; en fases críticas prueba CSRF, autorización, rotación de tokens, repetición idempotente y concurrencia. Seeds/migraciones se ejecutan dos veces sobre datos de prueba y se comprueba preservación. Revisar diff, estado remoto, conflictos y evidencia antes de integrar. Ante fallo de seguridad, secretos expuestos, riesgo de pérdida de datos, pruebas fallidas, permisos insuficientes o remoto incierto, detener el punto afectado y registrar evidencia y siguiente acción en `STATUS.md`.
