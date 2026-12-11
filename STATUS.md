# Estado del proyecto

Actualizado: 2026-12-11.

## T1.1 abierta · Configuración por despliegue

Sobre la base local `1917470`, el paquete `@inmobiliaria/config` exporta `BrandConfig`, `parseBrandConfig(input: unknown)` y `brandConfig`. El parser requiere `name` (1 a 100 caracteres tras recortar), `colors.{background,text,accent}` en formato `#RRGGBB` y `typography` (`system-ui` o `serif`). Las opciones booleanas `features.directory` y `features.leadCapture` valen `false` si se omiten. Campos desconocidos o valores inválidos producen `TypeError`. El layout integrado usa el nombre para los títulos y aplica la paleta y tipografía a las rutas públicas.

Comprobación local con Node 26.14.0: `npm ci --offline --no-audit` instaló 361 paquetes desde caché y advirtió del fin de soporte de ESLint 9.39.5. Pasaron lint, typecheck, build, las cuatro pruebas de `npm test`, cuatro pruebas adicionales con `node --test packages/config/test/config.test.mjs` y la integración HTTP local de `npm run test:integration`. La auditoría de vulnerabilidades quedó fuera de la instalación offline. En aquel momento quedaban pendientes la revisión conjunta y la verificación de accesibilidad; tras el PR #6 integrado, siguen pendientes las comprobaciones reales de accesibilidad en las páginas integradas.

## Integración de T1.1 y antecedentes locales

Antecedente previo a la integración, cadena comprobada con Git: `1917470` (main local) → `7526445` (paquetes) → `7525475` (portal) → `60c8a35` (agencia) → `97c9e8c` (documentación y base del worktree). La rama `pololi15/t11-config-flags` continúa esa historia.

Cada despliegue prepara su propio `packages/config/brand.json` antes de compilar. La marca inicial conserva los valores previos. Un par texto/fondo o acento/fondo por debajo de 4,5:1 en luminancia relativa sRGB produce `TypeError`. Son los pares usados para cuerpo, enlaces, campos, botón invertido y contorno de foco. Los tests comprueban blanco sobre blanco y los grises a ambos lados del umbral. La medición de estos tokens solo cubre esos pares.

Las dos opciones son independientes. Con directorio desactivado se omite el aviso; al activarlo se indica que agentes y oficinas no están disponibles. Sus rutas de índice y detalle devuelven 404. Con captación activa se explica la ausencia de canal configurado. Ambos estados carecen de formulario de contacto o destino de envío. El buscador GET sigue disponible. La demo `/agencia` es pública, ficticia y de solo lectura; `noindex` es una indicación para buscadores y el acceso es público.

Las pruebas SSR recorren la matriz de opciones y dos identidades. Las pruebas HTTP de producción verifican los metadatos, el tema, las rutas directas, los formularios GET y el destino de salto con `tabindex="-1"`. En builds locales con JSON temporal pasaron build e integración para ambas opciones activas (marca «Umbral de Papel», serif) y para cada opción activa por separado. La configuración versionada conserva ambas desactivadas. QA aún debe verificar foco y recorrido con teclado real, lector de pantalla, apariencia y responsive. El PR #6 incorporó el historial condensado en `220f084`; según coordinación, el usuario verificó manualmente la regla de `main` el 2026-12-11 y el PR tuvo aprobación y CI `verify` en verde. Esta actualización no verifica de nuevo esos datos.

QA reprodujo en `e84c33d` dos fallos de `npm test` (35 de 37 pasaron) al configurar «Umbral de Papel» con ambas opciones activas. Las pruebas de portada y configuración exigían a cualquier despliegue el nombre neutro y las dos opciones desactivadas. Ahora el parser prueba esos valores con una entrada explícita y la prueba de despliegue contrasta la marca cargada con su JSON. La matriz reproducible `npm run test:brands` ejecuta unitarias, build e integración HTTP para dos identidades y cuatro combinaciones por identidad en una copia temporal. Un fallo simulado de las unitarias devolvió el código 42 y eliminó la copia; el JSON del worktree conservó sus bytes originales.

## Antecedentes de integración local

Los siete commits seleccionados sobre `1917470` reúnen los cuatro paquetes. El catálogo valida filtros y pagina con orden estable. La UI aporta navegación, buscador, tarjetas y mensajes de estado. Captación valida el consentimiento y distingue los estados sin configurar y simulado. El mock no envía solicitudes ni almacena contactos. La inyección de proveedores reales carece de autorización.

El comando raíz `npm test`, usado por el job `verify`, incluye las suites de raíz, UI, configuración, dominio y captación. Las pruebas de UI verifican marcado renderizado en servidor (SSR). La apariencia, el foco y los recorridos con teclado real quedan sin verificar. La integración inicial comprobaba la portada técnica en loopback.

## Portal público integrado

Sobre `7526445`, inicio, listado y fichas comparten el tema configurado y un catálogo validado de cuatro propiedades ficticias. La búsqueda GET aplica los filtros del dominio. Los filtros inválidos se presentan con HTTP 200, una alerta y cero tarjetas. Una ficha inexistente devuelve HTTP 404. Solo se ofrecen enlaces locales y el contacto se muestra deshabilitado. Las pruebas cubren marcado SSR con dos configuraciones y respuestas HTTP del servidor de producción en loopback. La verificación visual, con teclado y con lector de pantalla sigue pendiente.

## Demo de agencia integrada

La demo de solo lectura (`60c8a35`) parte del portal público (`7525475`) y enlaza al catálogo. Ambos se integraron mediante el PR #6; las fases y la validación visual y con teclado siguen abiertas.

## Estado actual

- El PR #2 de bootstrap se integró en `9386464`; el PR #6 se integró en `220f084` con configuración, dominio, UI, captación simulada y portal. No hay migraciones ni servicios reales configurados. T0.1 y T1.1 continúan abiertas.
- T0.1 permanece incompleta. El registro histórico conserva observaciones puntuales de navegación, búsqueda por ciudad, teclado y descubrimiento pasivo. La evidencia preservada no permite reproducirlas de forma independiente. La investigación externa está suspendida por instrucción vigente. El prototipo local de diseño propio white-label puede avanzar, aunque T0.1 sigue siendo un requisito para cerrar T1.3.
- QA pidió anonimizar un enlace de perfil individual y aclarar que no se conservó evidencia histórica independiente; el documento indica estos límites. El historial Git conserva documentación previa. Se preparó historia limpia con respaldo privado tras detectarse un identificador personal en historia antigua; no publicar las referencias antiguas ni reescribirlas o eliminarlas unilateralmente.
- La propuesta de actualización de auditoría fue validada localmente con `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` (4 pruebas) y `npm run test:integration` (HTTP correcto). QA detectó y se corrigió un falso positivo posible de la prueba HTTP; las regresiones de colisión, fallo de arranque y limpieza pasaron.
- Para la ampliación visual histórica se repitieron `npm ci`, lint, typecheck, build, test (4 pasaron) e integración HTTP: todos finalizaron correctamente. `npm ci` informó cero vulnerabilidades conocidas y la advertencia de soporte de ESLint indicada abajo. QA y CI remotos siguen pendientes según el registro de aquella propuesta.

## Bloqueos y decisiones pendientes

- Historia y protección del PR #6: el bloqueo por referencias antiguas se resolvió usando el commit condensado autorizado `e0b8a67`, integrado en `220f084`; no publicar ni reescribir referencias antiguas. La consulta histórica de protección por API devolvió 404; el usuario verificó manualmente la regla el 2026-12-11, según coordinación. Para futuros PR sigue siendo necesario comprobar regla efectiva, base, aprobación y CI.

- Auditoría visual: la captura de Orca volvió a funcionar; el timeout previo no se reprodujo. No se guardaron imágenes con contenido de terceros. La cobertura visual, de teclado y de subdominios permanece incompleta; una consulta pasiva al índice de certificados agotó el tiempo de espera sin identificar causa.
- En una consulta histórica posterior, un alias redirigió a la portada y otro candidato presentó una discrepancia entre certificado y host. La inspección se detuvo sin eludir TLS. Su contenido quedó sin verificar. La suspensión vigente comprende también este candidato.
- Protección y PR: QA verificó en Orca la regla de `main`, una aprobación y `verify` obligatorio, antes de integrar los PR #1 y #2. Toda nueva propuesta requiere revisión de su SHA, privacidad, CI y aprobación en GitHub.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados. No crear integraciones reales sin la configuración y autorización necesarias.
- ESLint 9.39.5 carece de soporte según npm y se eligió por compatibilidad con los complementos actuales de Next; la evaluación offline independiente encontró en caché 9.39.4 y 9.39.5 sin soporte y 10.16.0 incompatible con los requisitos de pares de los plugins disponibles para eslint-config-next 16.5.1. La actualización requiere una fuente vigente autorizada o una instantánea offline con artefactos compatibles y evidencia de soporte, seguida de la batería completa. El lockfile se mantiene y el prototipo puede continuar. La auditoría de vulnerabilidades sigue pendiente de una fuente autorizada.

## Siguientes acciones

Para esta actualización documental pasaron `npm ci --offline --no-audit`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` (38 pruebas) y `npm run test:integration` en loopback. La auditoría de vulnerabilidades se omitió por la restricción de red; npm advirtió que ESLint 9 no tiene soporte y Node informó reparsing de módulos sin tipo declarado. QA & Release debe revisar cada nuevo SHA, las pruebas y la privacidad, y verificar foco, teclado, lector de pantalla, apariencia y responsive cuando se autorice el navegador. T0.1 continúa incompleta y la investigación externa suspendida. Ninguna fase se declara cerrada por la integración del PR #6.
