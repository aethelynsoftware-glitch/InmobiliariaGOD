# Estado del proyecto

Actualizado: 2026-12-11.

## Estado actual

- La base limpia se publicó en `main`. El PR #2 de bootstrap se integró en `9386464`; el repositorio incluye aplicación, dependencias y CI. No hay migraciones ni servicios reales configurados.
- T0.1 sigue en curso: `docs/reference-audit.md` recoge observaciones visuales y de teclado puntuales, transición de búsqueda por ciudad y descubrimiento pasivo de subdominios. La cobertura de páginas, subdominios y flujos sigue incompleta; no se declara cerrada.
- QA pidió anonimizar un enlace de perfil individual y aclarar que no se conservó evidencia histórica independiente; el documento indica estos límites. Se preparó historia limpia con respaldo privado tras detectarse un identificador personal en historia antigua; no publicar las referencias antiguas ni reescribirlas o eliminarlas unilateralmente.
- La propuesta de actualización de auditoría fue validada localmente con `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` (4 pruebas) y `npm run test:integration` (HTTP correcto). QA detectó y se corrigió un falso positivo posible de la prueba HTTP; las regresiones de colisión, fallo de arranque y limpieza pasaron.
- La ampliación visual se integró mediante PR #3 con QA y CI verificados. Los resultados y checks de cualquier propuesta posterior se revisan para su commit específico.
- QA probó parcialmente el teclado en el formulario público de venta y Builder examinó filtros y paginación; se registraron resultados, incertidumbres y limitaciones en la auditoría. Siguen pendientes la limpieza y persistencia de filtros, flujos y cobertura de accesibilidad.

## Bloqueos y decisiones pendientes

- QA PR #5: instalación limpia independiente interrumpida por `ENOSPC`; `/tmp` en tmpfs registró 100 % de uso. No se ejecutó el resto de esa batería independiente. Repetir en un directorio temporal nuevo sobre `/home`, con espacio disponible y `TMPDIR` explícito, y registrar el resultado para el SHA revisado antes de aprobar. No eliminar archivos ajenos ni el respaldo.
- Auditoría visual: la captura de Orca volvió a funcionar; el timeout previo no se reprodujo. No se guardaron imágenes con contenido de terceros. La cobertura visual, de teclado y de subdominios permanece incompleta; una consulta pasiva al índice de certificados agotó el tiempo de espera sin identificar causa.
- Subdominio público candidato: el índice de certificados respondió en una consulta posterior. `www.remax.bo` redirigió a la portada; `lp.remax.bo` presentó discrepancia TLS de certificado y host. Inspección detenida sin eludir TLS; solicitar al usuario una URL pública alternativa verificable o acceso seguro apropiado para ese punto.
- Protección y PR: QA verificó en Orca la regla de `main`, una aprobación y `verify` obligatorio, antes de integrar los PR #1 y #2. Toda nueva propuesta requiere revisión de su SHA, privacidad, CI y aprobación en GitHub.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados. No crear integraciones reales sin la configuración y autorización necesarias.
- ESLint 9.39.5 carece de soporte según npm y se eligió por compatibilidad con los complementos actuales de Next; evaluar una actualización compatible antes de producción.

## Siguientes acciones

1. QA & Release: revisar evidencia, límites, privacidad y pruebas del siguiente PR de auditoría antes de integrar.
2. Investigación: ampliar T0.1 a fichas, directorios, landings, teclado y subdominios públicos verificables sin incluir datos privados o personales.
3. Tech Lead: coordinar cambios de rama y publicación del PR sin transferir referencias antiguas ni sobrescribir trabajo ajeno.
