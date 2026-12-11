# Estado del proyecto

Actualizado: 2026-12-10.

## Estado actual

- La base limpia se publicó en `main`. El PR #2 de bootstrap se integró en `9386464`; el repositorio incluye aplicación, dependencias y CI. No hay migraciones ni servicios reales configurados.
- T0.1 sigue en curso: `docs/reference-audit.md` recoge observaciones directas limitadas, resultados indexados y criterios propuestos. La auditoría visual, la cobertura de subdominios y la comprobación de flujos siguen incompletas; no se declara cerrada.
- QA pidió anonimizar un enlace de perfil individual y aclarar que no se conservó evidencia histórica independiente; el documento indica estos límites. Se preparó historia limpia con respaldo privado tras detectarse un identificador personal en historia antigua; no publicar las referencias antiguas ni reescribirlas o eliminarlas unilateralmente.
- La propuesta de actualización de auditoría fue validada localmente con `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` (4 pruebas) y `npm run test:integration` (HTTP correcto). QA detectó y se corrigió un falso positivo posible de la prueba HTTP; las regresiones de colisión, fallo de arranque y limpieza pasaron.

## Bloqueos y decisiones pendientes

- Auditoría visual: dos capturas de Orca fallaron con `Page.captureScreenshot` por timeout al dibujar el frame. Se necesita un navegador de inspección visual funcional o asistencia del usuario; no se ha demostrado WAF ni falta de permisos. La cobertura de subdominios sigue pendiente.
- Protección y PR: GitHub muestra una regla para `main`, según coordinación. Los checks concretos y el comportamiento efectivo de la protección requieren verificación independiente; QA & Release debe revisar el SHA propuesto, privacidad, CI y el PR antes de integrar.
- Mapas reales: proveedor y requisitos de acceso no definidos; la integración real queda detenida hasta decidirlos y obtener las credenciales necesarias.
- Hosting, dominio propio, datos reales y proveedores de mensajería: no seleccionados. No crear integraciones reales sin la configuración y autorización necesarias.
- ESLint 9.39.5 carece de soporte según npm y se eligió por compatibilidad con los complementos actuales de Next; evaluar una actualización compatible antes de producción.

## Siguientes acciones

1. QA & Release: revisar la reconciliación de `STATUS.md`, resultados locales, privacidad, protección y checks remotos sobre el SHA propuesto antes de integrar.
2. Investigación: completar T0.1 tras resolver la inspección visual y ampliar el inventario público sin incluir datos privados o personales.
3. Tech Lead: coordinar cambios de rama y publicación del PR sin transferir referencias antiguas ni sobrescribir trabajo ajeno.
