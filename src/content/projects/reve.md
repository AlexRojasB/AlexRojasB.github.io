---
title: ReVe
summary: App móvil para llevar el mantenimiento del vehículo. Registra cambios de aceite, frenos, fluidos, combustible y kilometraje, funciona sin internet y sincroniza con la nube cuando hay conexión.
cover: /covers/reve.svg
coverAlt: Logo de ReVe junto a una pantalla de la app con la vida del aceite al 72 %
icon: 🚗
accent: '#38bdf8'
status: produccion
statusNote: En uso en Android, aún no publicada en tiendas
category: App móvil
order: 2
stack: [.NET MAUI, .NET 10, MVVM, EF Core, SQLite, Supabase, Azure Blob Storage]
highlights:
  - Local first. Todo se guarda de inmediato en el teléfono y se sincroniza después, con reintentos.
  - Vida útil por kilómetros y meses, con porcentaje de desgaste y recordatorios locales.
  - Varios vehículos con historial técnico completo, incluyendo cargas de combustible y viajes.
  - Interfaz bilingüe, en español e inglés.
---

ReVe convierte el mantenimiento del carro en algo ordenado y medible. En vez de acordarse de
cuándo fue el último cambio de aceite, la app lleva el historial de cada vehículo y avisa cuando
algo está por vencer.

## Qué incluye hoy

- Registro de vehículos con marca, modelo, año, placa, VIN, odómetro y RTV.
- Cambios de aceite con vida útil por kilómetros y por meses.
- Frenos por posición, con tipos de intervención.
- Refrigerante, líquido de frenos y líquido de transmisión.
- Cargas de combustible con costo, litros, precio por litro y estación.
- Historial de kilometraje y seguimiento de viajes.

## Arquitectura

Construida con **.NET MAUI sobre .NET 10** y patrón **MVVM**. Los datos viven en **SQLite** con
**EF Core** y se sincronizan con **Supabase**, que también maneja la autenticación. Las
imágenes se guardan en **Azure Blob Storage**. La sincronización resuelve conflictos por última
actualización y usa eliminación lógica para no perder información.

## Lo que sigue

Llantas y rines, gráfica de gastos por vehículo, recordatorios de RTV y marchamo, y exportar el
historial del vehículo.
