// Datos generales del sitio.
// Regla: aquí solo va información confirmada por Alexander. Lo que esté vacío no se muestra.
export const site = {
  name: 'Alexander Rojas',
  role: 'Desarrollador full stack',
  available: true,
  location: 'Costa Rica',
  tagline:
    '12 años construyendo backend y apps móviles sobre una base sólida de arquitectura. Aquí reúno los proyectos personales que voy sacando adelante.',
  // Texto de "Sobre mí". Dejar vacío ('') para ocultar la sección hasta completar el cuestionario.
  about: [
    'Soy desarrollador full stack con 12 años de experiencia. Mi fuerte es el backend y el desarrollo móvil, siempre con una base sólida de arquitectura.',
    'Siempre me ha gustado programar. Ahora aprovecho la IA para darle vida a ideas que llevaba años guardando, y este portafolio reúne esos proyectos. Fuera del código me gustan los videojuegos y los juegos de mesa, de ahí salió Game Library.',
  ],
  experience: [
    {
      company: 'Gorilla Logic',
      role: 'Backend, mobile y full stack developer',
      years: '7 años',
      summary:
        'Proyectos para clientes de muchas industrias. En Adia, un sistema de adquisición de talento, heredamos un código enredado y sin buenas prácticas y lo dejamos ordenado y mucho más eficiente.',
    },
    {
      company: 'Open Systems',
      role: '.NET y mobile developer',
      years: '5 años',
      summary:
        'Lideré el equipo de desarrollo móvil que creó tres apps con Xamarin.Forms, entre ellas Crew2 e InstallerX, con las que Home Depot se sumó como cliente.',
    },
  ],
  industries: ['ERP', 'Reparación de motores marinos', 'Gestión de almacenes', 'Retail (Home Depot)', 'Adquisición de talento (Adia)', 'Gestión de concesionarios (Autosoft)', 'AHP', 'Cumplimiento de órdenes tributarias'],
  // Tecnologías principales, según los proyectos publicados.
  skills: ['.NET / C#', 'ASP.NET Core', '.NET MAUI', 'Angular', 'SvelteKit', 'Astro', 'PostgreSQL', 'Supabase', 'Railway', 'Cloudflare'],
  links: {
    github: 'https://github.com/AlexRojasB',
    linkedin: 'https://www.linkedin.com/in/alexanderrojas-b',
    email: 'alexrrojas.b@gmail.com'
  },
};
