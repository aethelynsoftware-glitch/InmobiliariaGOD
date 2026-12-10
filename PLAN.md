# Plan de plataforma inmobiliaria

Fecha de inicio: 2026-12-10. Estado: planificación; ninguna fase terminada.

## Objetivo y referencia

Crear una plataforma inmobiliaria modular, accesible y personalizable para Bolivia. Tomar como referencia patrones públicos de navegación, disposición y experiencia de https://remax.bo/ y sus subdominios públicos, sin copiar marcas, textos, fotografías, datos personales ni contenido privado. Toda identidad visual, contacto y módulos son configuración white-label. No acceder a intranets ni áreas autenticadas de terceros.

Investigación inicial basada en contenido público indexado, no una auditoría visual completa: inicio con búsqueda por intención y ciudad, llamadas a la acción, oficinas y landings; detalle de propiedad con precio, ubicación, atributos y contacto; oficina con agentes y propiedades; perfil de agente con presentación, contacto y propiedades; landing de captación. Fuentes: https://remax.bo/ , https://remax.bo/rent , https://remax.bo/offices/detail/remax-urban y https://remax.bo/agents como punto de partida; la evidencia individual de perfil fue anonimizada. Los resultados indexados pueden estar desactualizados. Falta inspeccionar visualmente en móvil y escritorio, navegación y buscador interactivo, así como descubrir y verificar subdominios públicos; no se afirma cobertura exhaustiva.

## Decisiones de arquitectura

- Monorepo npm: `apps/web` con Next.js App Router, React y TypeScript; `packages/domain` para tipos y reglas puras; `packages/ui` para componentes compartidos; `packages/config` para configuración y tema; `docs/` para decisiones e investigación. Versiones estables compatibles, fijadas en lockfile por Builder. Node LTS fijado y documentado.
- Modular monolith inicialmente, con límites por dominio: catálogo y búsqueda, propiedades, agentes y oficinas, captación, identidad y sesiones, disponibilidad/reservas, pagos y configuración de marca. UI no accede directamente a persistencia o proveedores; puertos y adaptadores intercambiables. Un único despliegue inicial; no anticipar microservicios.
- Rutas públicas previstas: `/`, `/propiedades`, `/propiedades/[slug]`, `/oficinas`, `/oficinas/[slug]`, `/agentes`, `/agentes/[slug]` y landings configurables. Datos iniciales exclusivamente ficticios. SEO, teclado, semántica y diseño adaptable desde el inicio.
- Contratos iniciales: `Money { amountMinor: number; currency: 'BOB' | 'USD' }` con enteros seguros; `Listing { id, slug, title, operation, propertyType, status, price, city, areaM2?, bedrooms?, bathrooms?, imageUrls[], agentId?, officeId? }`; `operation: 'sale' | 'rent' | 'anticretico'`; ausencia de valores representada por `null` u omisión documentada. Contratos son propuesta, validados en cada PR; jamás convertir monedas implícitamente. Filtros serializables en URL, paginación y orden estables.
- Marca: `BrandConfig { name, logoUrl?, colors, typography, contact, features }`, validada en servidor, con valores neutros y URLs permitidas. Aislar configuración por tenant cuando se implemente multitenancy; no asumirlo resuelto.
- Persistencia y proveedores: PostgreSQL previsto; repositorios con interfaces, migraciones versionadas y seeds idempotentes no destructivos. Proveedores de mapas y mensajería no elegidos; interfaz y estados sin configurar antes de cualquier integración real. Las claves no entran al repositorio.
- Seguridad desde su introducción: cookies `HttpOnly`, `Secure` en HTTPS y `SameSite` apropiado, CSRF en operaciones autenticadas, rotación y revocación de refresh tokens; validación servidor, autorización por recurso/tenant y limitación de abuso. Idempotencia persistente por operación y transacciones/restricciones para disponibilidad atómica. Pagos nuevos solo mediante proveedor QR mock; Stripe legado sin nuevos cobros. No activar flujos críticos hasta demostrar integración y concurrencia.

## Fases y tareas atómicas

Toda tarea va en rama y worktree propios desde `main`, mediante PR; solo la inicialización de estos dos documentos está exceptuada. No realizar pushes directos a `main`. Antes de abrir worktree comprobar estado y base; no tocar trabajo ajeno. Registrar dependencias, archivos compartidos y conflictos. Cada PR actualiza `STATUS.md` en coordinación; resolver ese archivo al final contra la base actual, sin sobrescribir avances.

### 0. Referencia y bootstrap

**T0.1 — Auditoría pública.** Dependencias: ninguna. Objetivo: `docs/reference-audit.md`. Inventariar rutas públicas y subdominios descubiertos con fuente, fecha y alcance; describir en escritorio/móvil navegación, buscador, fichas, directorios, landings y estados. Distinguir observación directa de contenido indexado y supuestos; no recolectar datos personales ni assets. Registrar WAF o inaccesibilidad sin eludir restricciones. Aceptación: matriz de páginas y componentes, brechas explícitas y capturas solo si el uso está permitido y no contienen datos personales. Pruebas: verificar enlaces y documentar viewport, método y resultados.

**T0.2 — Bootstrap técnico.** Dependencias: documentos iniciales. Objetivo: raíz, `apps/web`, `packages/{domain,ui,config}`, `docs/`, CI y `.gitignore`. Crear workspace mínimo con scripts `lint`, `typecheck`, `build`, `test`; página neutra accesible y prueba de comportamiento básica; fijar versiones y lockfile, documentar Node y comandos. Sin secretos, servicios externos ni funcionalidades simuladas que aparenten funcionar. Aceptación: instalación limpia y scripts correctos desde raíz; CI reproduce comandos; estructura modular y marca neutral. Pruebas: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`; prueba de arranque/HTTP si corresponde. PR exclusivamente de bootstrap y actualización de estado.

### 1. Experiencia pública con datos ficticios

**T1.1 — Configuración y UI.** Depende de T0.2. `packages/config`, `packages/ui`, pruebas. Contratos `BrandConfig`, tema validado y componentes accesibles de navegación, botones, formularios y tarjetas. Aceptación: cambio de tema sin tocar componentes; estados de foco/error y responsive. Pruebas de validación y teclado.

**T1.2 — Dominio y búsqueda.** Depende de T0.2. `packages/domain`, adaptador de datos ficticios y pruebas. Tipos de listado y `SearchQuery` con operación, ciudad, tipo, precio, página y orden; validación y normalización de filtros. Aceptación: URL reproducible, resultados estables, cero resultados y datos faltantes explícitos. Pruebas de filtros combinados, límites y paginación.

**T1.3 — Inicio y resultados.** Depende de T0.1, T1.1 y T1.2. `apps/web` y pruebas. Inicio con buscador, secciones configurables y resultados con tarjetas; filtros, carga, vacío y error. Aceptación: búsqueda navegable por teclado, adaptable y enlace compartible. Pruebas de integración de búsqueda y navegación.

**T1.4 — Detalle y directorios.** Depende de T1.1 y T1.2. Páginas de propiedad, oficina y agente con contenido ficticio, relaciones y 404. Aceptación: información esencial, enlaces, datos faltantes y metadatos; sin contacto real fingido. Pruebas de rutas, 404 y relaciones.

**T1.5 — Captación.** Depende de T1.4. Formulario accesible y puerto `LeadRepository` con adaptador de prueba; no enviar mensajes reales sin proveedor y autorización. Aceptación: validación servidor, consentimiento y estados claros; ningún dato personal en logs. Pruebas de validación, duplicados e integración del puerto.

### 2. Backend y operaciones

T2.1 persistencia y migraciones idempotentes no destructivas; T2.2 identidad, autorización, sesiones y CSRF; T2.3 disponibilidad con transacciones y concurrencia; T2.4 puerto de pagos y QR mock con idempotencia; T2.5 proveedores reales solo con configuración, credenciales y decisiones de producto explícitas. Cada una requiere especificación atómica y PR antes de implementación. Stripe permanece legado sin crear cobros. Mapas reales quedan bloqueados hasta seleccionar proveedor y obtener sus requisitos de acceso.

## Cierre y QA & Release

Ninguna fase se cierra sin evidencia de `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` y pruebas de integración pertinentes sobre el commit revisado. Registrar versiones, comandos y resultados, sin secretos ni datos personales. QA verifica responsive, teclado, configuración white-label, estados vacíos/error, enlaces y accesibilidad; en fases críticas prueba CSRF, autorización, rotación de tokens, repetición idempotente y concurrencia. Seeds/migraciones se ejecutan dos veces sobre datos de prueba y se comprueba preservación. Revisar diff, estado remoto, conflictos y evidencia antes de integrar. Ante fallo de seguridad, secretos expuestos, riesgo de pérdida de datos, pruebas fallidas, permisos insuficientes o remoto incierto, detener el punto afectado y registrar evidencia y siguiente acción en `STATUS.md`.
