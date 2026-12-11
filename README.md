# Plataforma inmobiliaria

Base inicial de un monorepo npm para una inmobiliaria configurable. Requiere Node 26.14.0 LTS (`.nvmrc`) y npm incluido con Node.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm test
npm run test:integration
```

La prueba HTTP requiere ejecutar `npm run build` primero y usa un puerto local asignado por el sistema. `apps/web` contiene la aplicación Next.js; `packages/config`, `packages/domain` y `packages/ui` delimitan configuración, dominio y presentación. El catálogo permite búsquedas locales con datos ficticios. Para preparar otro despliegue, configura `packages/config/brand.json` y vuelve a compilar. El nombre alimenta los títulos y la cabecera. La paleta admite colores `#RRGGBB` y requiere al menos 4,5:1 entre texto y fondo y entre acento y fondo. Una combinación ilegible detiene el build con `TypeError`. La tipografía admite `system-ui` y `serif`. Al activar `features.directory` o `features.leadCapture`, el portal comunica la ausencia de directorio o canal configurado, respectivamente. No se necesitan servicios externos ni credenciales. Las fases y limitaciones están en `PLAN.md` y `STATUS.md`.
