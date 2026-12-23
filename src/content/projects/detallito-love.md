---
title: detallito.love
summary: Web minimalista para el Día del Amor y la Amistad. Cada persona arma su ramo o su caja de bombones, comparte el enlace y sus amigos le dejan flores, bombones o cartas secretas que se abren el 14 de febrero.
cover: /covers/detallito-love.webp
coverAlt: Ramo 3D de detallito.love con flores, papel kraft, lazo rojo y cartas con sello
icon: 💌
accent: '#e11d48'
status: produccion
statusNote: Los mensajes se abren el 14 de febrero
category: Web app
year: 2026
order: 1
stack: [SvelteKit, Three.js, Supabase, Cloudflare Pages]
links:
  live: https://detallito.love
highlights:
  - Sin registro ni inicio de sesión. Se entra con un enlace y un código secreto.
  - Ramo y caja de bombones en 3D semirrealista que se gira con el dedo.
  - Flores, bombones y cartas personalizables, con mensajes que solo el dueño puede leer.
  - Pensada para compartirse por WhatsApp e historias de Instagram, con vista previa propia por ramo.
---

detallito.love nace de una idea simple: que cualquiera pueda recibir detallitos de sus amigos sin
descargar nada ni crear una cuenta. El dueño escoge un ramo o una caja de bombones, comparte su
enlace y los demás le van dejando flores, bombones o, si son admiradores secretos, cartas que caen
alrededor.

Todo se mantiene cerrado hasta el 14 de febrero a la medianoche, hora local del dueño. Después,
el ramo queda como recuerdo.

## Decisiones técnicas

- **Mobile first y liviana**: SvelteKit para que cargue rápido en cualquier teléfono.
- **3D real** con Three.js. Se descartó una versión en SVG 2D porque se veía demasiado plana.
- **Supabase** como base de datos y **Cloudflare Pages** como hosting, ambos en plan gratis y
  preparados para picos de tráfico.
