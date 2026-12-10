# Estado del proyecto

Actualizado: 2026-12-10.

## Estado actual

- Directorio inicialmente vacío; repositorio Git inicializado en `main`. Documentos de arranque creados según la excepción del flujo de PR. Ninguna fase se declara completa.
- Arquitectura y tareas iniciales en `PLAN.md`. No hay aplicación, dependencias, CI, migraciones ni servicios configurados.
- Investigación preliminar basada en resultados públicos indexados: inicio, landing, propiedad, oficina y agente. No equivale a una revisión visual o funcional completa. La cobertura de subdominios públicos está pendiente de descubrimiento y comprobación en T0.1.
- Pruebas `npm ci`, lint, typecheck, build, test e integración: **no ejecutadas**, aún no existe proyecto npm.

## Bloqueos y decisiones pendientes

- Auditoría visual y de subdominios: pendiente; por ahora no se ha identificado un bloqueo de permisos o WAF. Si aparece, detener el punto afectado, registrar la evidencia sin datos sensibles y solicitar el acceso necesario.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias. No se requieren credenciales para bootstrap o datos ficticios.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados; no necesarios para T0.1/T0.2. No crear integraciones reales sin la configuración y autorización necesarias.

## Siguientes acciones

1. Builder: T0.2 en rama/worktree independiente y PR; ejecutar la batería indicada en `PLAN.md`.
2. Investigación: T0.1 en rama independiente; documentar observaciones y límites sin contenido privado ni personal.
3. QA & Release: verificar PRs, resultados y conflictos, especialmente `STATUS.md`, antes de integrar; no hacer push directo a `main`.
