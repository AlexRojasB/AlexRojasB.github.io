---
title: BarBook
summary: App web para bares y bartenders que guarda las recetas de cócteles con su costo real. Calcula costo por trago, precio sugerido y ganancia esperada, y exporta las recetas a Excel y PDF.
cover: /covers/barbook.svg
coverAlt: Copa de cóctel junto a una ficha de receta con costo, precio sugerido y margen
icon: 🍸
accent: '#14b8a6'
status: produccion
statusNote: En uso por un bar piloto · tiene demo sin registro
category: Web app / SaaS
year: 2026
order: 5
stack: [Next.js, TypeScript, tRPC, Zod, Prisma, PostgreSQL, Neon, Auth.js, Vercel, Vitest, Playwright]
links:
  live: https://bar-book-web.vercel.app/auth
highlights:
  - Costeo de cada receta a partir del precio y la unidad de cada ingrediente, con precio sugerido y margen.
  - Exportación de varias recetas a Excel con hoja resumen y una hoja por receta, y fichas en PDF.
  - Importación de ingredientes y recetas desde Excel.
  - Cuentas aisladas por negocio, panel con indicadores y gráficos, e interfaz en español e inglés.
---

En un bar, saber cuánto cuesta realmente cada cóctel suele quedar en una hoja de cálculo que
nadie actualiza. BarBook junta las recetas y los costos en un solo lugar: se registran los
ingredientes con su presentación y precio, se arman las recetas y la app calcula el costo por
trago, el precio sugerido y la ganancia esperada.

Hoy la usa un amigo en su bar como piloto en producción. Para verla sin crear cuenta, en la
entrada está el botón **Try Demo**, que abre un bar de ejemplo con recetas ya cargadas.

## Qué incluye

- Ingredientes con unidades, tipos y precio por unidad calculado.
- Recetas con categorías de color, búsqueda y filtros.
- Panel con indicadores clave y gráficos de costos.
- Exportación a Excel con formato de moneda y porcentajes, y fichas de receta en PDF.

## Arquitectura

Monorepo con **Turborepo** y **pnpm**. La app es **Next.js** con App Router y **tRPC**, con
tipos de punta a punta desde **Prisma** hasta los esquemas de **Zod**. Los datos viven en
**PostgreSQL** sobre **Neon**, con ramas separadas para QA y producción, y la web se publica en
**Vercel** con el flujo `develop → qa → main`. Las pruebas usan **Vitest** y **Playwright**.
