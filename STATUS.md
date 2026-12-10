# Estado del proyecto

Actualizado: 2026-12-10.

## Estado actual

- Directorio inicialmente vacío; repositorio Git inicializado en `main`. Documentos de arranque creados según la excepción del flujo de PR. Ninguna fase se declara completa.
- Arquitectura y tareas iniciales en `PLAN.md`. T0.2 prepara aplicación, dependencias y CI en rama aislada; no hay migraciones ni servicios configurados.
- Investigación preliminar basada en resultados públicos indexados: inicio, landing, propiedad, oficina y agente. No equivale a una revisión visual o funcional completa. La cobertura de subdominios públicos está pendiente de descubrimiento y comprobación en T0.1.
- Validación local de T0.2: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` y `npm run test:integration` completados correctamente. La prueba de integración comprobó HTTP 200 y contenido inicial.

## Bloqueos y decisiones pendientes

- Auditoría visual y de subdominios: pendiente; por ahora no se ha identificado un bloqueo de permisos o WAF. Si aparece, detener el punto afectado, registrar la evidencia sin datos sensibles y solicitar el acceso necesario.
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
- QA informó un identificador personal en la historia original; se preparó una candidata con historia saneada y respaldo privado. No publicar ni integrar hasta que Tech Lead y QA validen la candidata, el traslado y la decisión de base. No reescribir ni eliminar la historia original unilateralmente.
- T0.1 sigue en auditoría independiente y no se declara cerrada. No se ha comprobado CI remoto ni abierto PR.
