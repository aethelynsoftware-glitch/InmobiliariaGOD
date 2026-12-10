# Estado del proyecto

Actualizado: 2026-12-10.

## Estado actual

- Directorio inicialmente vacío; repositorio Git inicializado en `main`. Documentos de arranque creados según la excepción del flujo de PR. Ninguna fase se declara completa.
- Arquitectura y tareas iniciales en `PLAN.md`. T0.2 prepara aplicación, dependencias y CI en rama aislada; no hay migraciones ni servicios configurados.
- Investigación preliminar basada en resultados públicos indexados: inicio, landing, propiedad, oficina y agente. No equivale a una revisión visual o funcional completa. La cobertura de subdominios públicos está pendiente de descubrimiento y comprobación en T0.1.
- Validación local de T0.2: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` y `npm run test:integration` completados correctamente. QA detectó un falso positivo posible en la prueba HTTP anterior. Se corrigió con puerto asignado por el sistema, señal del proceso hijo y verificación de identidad de respuesta; regresiones de colisión, fallo de arranque y limpieza pasaron. La integración real respondió HTTP 200.

## Bloqueos y decisiones pendientes

- Auditoría visual: dos capturas de Orca fallaron con `Page.captureScreenshot` por timeout al dibujar el frame. Se necesita un navegador de inspección visual funcional o asistencia del usuario; no se ha demostrado WAF ni falta de permisos. La cobertura de subdominios sigue pendiente.
- Flujo de PR remoto: el coordinador informó que `main` remoto contiene la base limpia `c50f736` y que GitHub muestra una regla para `main`. Los checks concretos aún no están seleccionados y la protección no se ha verificado. Esta candidata sigue en rama local; quedan pendientes la revisión de QA, el PR y la comprobación de CI remoto.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias. No se requieren credenciales para bootstrap o datos ficticios.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados; no necesarios para T0.1/T0.2. No crear integraciones reales sin la configuración y autorización necesarias.

## Siguientes acciones

1. Builder: T0.2 en rama/worktree independiente y PR; ejecutar la batería indicada en `PLAN.md`.
2. Investigación: T0.1 en rama independiente; documentar observaciones y límites sin contenido privado ni personal.
3. QA & Release: verificar PRs, resultados y conflictos, especialmente `STATUS.md`, antes de integrar; no hacer push directo a `main`.

## T0.2 — Candidata para QA

- Rama `feat/bootstrap-clean` desde `c50f736`; traslado de fuentes del bootstrap mediante lista explícita y comparación SHA-256. La rama y el worktree anteriores se conservan intactos.
- Next.js, React y TypeScript en monorepo npm, con configuración de marca neutral, paquetes de dominio y UI, página inicial y CI. Sin buscador, catálogo ni integraciones reales.
- `npm ci` informó cero vulnerabilidades conocidas y advirtió que ESLint 9.39.5 no tiene soporte. ESLint 9.39.5 se eligió por compatibilidad con complementos de `eslint-config-next` 16.5.1; npm advierte que ya no tiene soporte. Evaluar una actualización compatible antes de producción.
- QA informó un identificador personal en la historia original; se preparó una candidata con historia saneada y respaldo privado. El coordinador informó que la base limpia se publicó en `main`; no publicar ni integrar esta rama hasta que Tech Lead y QA validen el traslado y la revisión. No reescribir ni eliminar la historia original unilateralmente.
- T0.1 sigue en auditoría independiente y no se declara cerrada. QA & Release debe revisar la evidencia, los conflictos de `STATUS.md` y los checks del commit; no se ha comprobado CI remoto ni abierto PR.
