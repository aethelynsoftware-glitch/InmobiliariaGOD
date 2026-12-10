# Estado del proyecto

Actualizado: 2026-12-10.

## Estado actual

- Directorio inicialmente vacío; repositorio Git inicializado en `main`. Documentos de arranque creados según la excepción del flujo de PR. Ninguna fase se declara completa.
- Arquitectura y tareas iniciales en `PLAN.md`. No hay aplicación, dependencias, CI, migraciones ni servicios configurados.
- T0.1 en curso en rama `audit/t0-1`: `docs/reference-audit.md` registra evidencia directa del inicio y buscador, fuentes indexadas y criterios propuestos. La auditoría visual y de subdominios no está completa.
- QA solicitó corregir un identificador personal en una URL y aclarar la falta de evidencia histórica conservada; ambos puntos se corrigieron en esta rama y requieren nueva revisión. La misma URL estaba en el plan inicial y también se anonimizó aquí.
- QA confirmó las correcciones en `2a2fc59`, pero el identificador personal permanece en commits históricos de la base y de la rama. **No publicar ni integrar ese historial** hasta decidir con el usuario un tratamiento que elimine el identificador de la historia publicable y coordinarlo con Builder y QA; no reescribir unilateralmente. El dictamen general sigue bloqueado.
- Pruebas `npm ci`, lint, typecheck, build, test e integración: **no ejecutadas**, aún no existe proyecto npm.

## Bloqueos y decisiones pendientes

- Auditoría visual: dos capturas de Orca fallaron con `Page.captureScreenshot` por timeout al dibujar el frame. Se necesita un navegador de inspección visual funcional o asistencia del usuario; no se ha demostrado WAF ni falta de permisos. Cobertura de subdominios sigue pendiente.
- Flujo de PR remoto: `origin` está configurado y `main` remoto apunta a la base documental limpia `c50f736`; el intento anterior con HTTP 403 se resolvió. La cuenta tiene escritura pero no administración; la consulta de protección de `main` respondió HTTP 404, por lo que no se pudo verificar ni configurar la protección. Solicitar acceso de administración o que una persona administradora establezca y confirme la protección, revisiones y checks requeridos. No integrar hasta verificarlo.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias. No se requieren credenciales para bootstrap o datos ficticios.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados; no necesarios para T0.1/T0.2. No crear integraciones reales sin la configuración y autorización necesarias.

## Siguientes acciones

1. Builder: T0.2 en rama/worktree independiente y PR; ejecutar la batería indicada en `PLAN.md`.
2. Investigación: completar T0.1 en rama independiente tras resolver inspección visual; ampliar inventario público y no incluir contenido privado ni personal.
3. QA & Release: verificar PRs, resultados y conflictos, especialmente `STATUS.md`, antes de integrar; no hacer push directo a `main`.
