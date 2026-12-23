---
title: CR Fuel Scraper
summary: API abierta con los precios oficiales de combustible de Costa Rica. Toma los datos de RECOPE y ARESEP, los valida entre fuentes y los expone en una API REST con historial.
cover: /covers/cr-fuel-scraper.svg
coverAlt: Tablero de precios de combustible y respuesta de la API
icon: ⛽
accent: '#f59e0b'
status: produccion
category: API / Open source
order: 3
stack: [.NET 8, ASP.NET Core, EF Core, PostgreSQL, Docker, Railway, Astro, xUnit]
links:
  live: https://crfuelpriceservice.netlify.app/
  repo: https://github.com/AlexRojasB/costa-rica-fuel-prices
highlights:
  - Cadena de fuentes con respaldo automático. API de RECOPE, HTML de RECOPE, ARESEP y caché local.
  - Validación cruzada entre fuentes y puntaje de confianza en cada precio.
  - Historial de precios con filtros, monitoreo de la salud de cada fuente y Swagger.
  - API keys, límites por minuto y por día, y más de 100 pruebas automatizadas.
---

Los precios de combustible en Costa Rica los regula ARESEP y los publica RECOPE, pero no existía
una API pública y estable para consultarlos. Muchas apps terminan haciendo scraping propio, que
se rompe con cualquier cambio de diseño en la página.

CR Fuel Scraper resuelve eso con una capa confiable. Nació para alimentar la sección de
combustible de [ReVe](/proyectos/reve/), y ahora cualquier desarrollador puede usarla.

## Cómo funciona

1. Un servicio en segundo plano consulta las fuentes en orden de prioridad.
2. Si la fuente principal falla, la siguiente toma el relevo automáticamente.
3. Los precios se comparan entre fuentes. Si difieren más de un 5 %, baja el puntaje de confianza
   y el conflicto queda registrado.
4. Los resultados se guardan en PostgreSQL y se sirven con caché.

## Detalles

- Desglose del precio: sin impuesto, impuesto, margen de distribución y total al consumidor.
- Retry con backoff exponencial y circuit breaker.
- Portal estático en Astro para documentación y solicitud de API keys.
