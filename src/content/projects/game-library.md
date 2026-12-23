---
title: Game Library
summary: Biblioteca personal de videojuegos y juegos de mesa. Importa tu colección de Steam, registra lo que juegas y deja que un sorteo te ayude a escoger el siguiente juego.
cover: /covers/game-library.svg
coverAlt: Logo de Game Library con portadas de juegos y un dado
icon: 🎲
accent: '#d98552'
status: beta
statusNote: MVP en QA privado
category: Web app / PWA
year: 2026
order: 4
stack: [Angular, PWA, ASP.NET Core, .NET 10, EF Core, PostgreSQL, Supabase Auth, Playwright]
links:
  repo: https://github.com/AlexRojasB/GameLibrary
highlights:
  - Videojuegos y juegos de mesa en un solo catálogo, con búsqueda, filtros, plataformas y géneros.
  - Importación desde Steam con portadas, géneros y horas jugadas.
  - Random Picker con rondas, historial y estadísticas de juegos saltados y escogidos.
  - PWA instalable, modo oscuro y CI con cinco verificaciones obligatorias.
---

Game Library nació de un problema conocido: una biblioteca enorme y nunca saber qué jugar. La app
reúne videojuegos y juegos de mesa en un solo lugar y agrega un **Random Picker** que propone el
siguiente juego, recuerda los que saltaste y muestra estadísticas de tus decisiones.

## Steam

La cuenta de Steam se vincula con OpenID y la clave de la Web API se queda solo en el servidor.
Se puede previsualizar e importar la biblioteca por partes, sin duplicar juegos, con portadas
verticales, géneros mapeados a los propios de la app y el tiempo jugado acumulado.

## Arquitectura

- **Frontend**: Angular como PWA instalable.
- **Backend**: ASP.NET Core sobre .NET 10 con EF Core y PostgreSQL.
- **Autenticación**: Supabase Auth con JWT. Cada biblioteca está aislada por usuario.
- **Calidad**: pruebas de backend, PostgreSQL, frontend y E2E con Playwright. Las ramas
  protegidas exigen las cinco verificaciones de CI antes de fusionar.
