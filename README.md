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

La prueba HTTP requiere ejecutar `npm run build` primero y usa un puerto local asignado por el sistema. `apps/web` contiene la aplicación Next.js; `packages/config`, `packages/domain` y `packages/ui` delimitan configuración, dominio y presentación. La página es una base neutra sin buscador ni contacto operativo. No se necesitan servicios externos ni credenciales. Las fases y limitaciones están en `PLAN.md` y `STATUS.md`.
