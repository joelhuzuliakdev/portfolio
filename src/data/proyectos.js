// Data de proyectos del portfolio.
// Para agregar uno nuevo: copiá un objeto, completá los campos y listo —
// aparece automáticamente en la grilla y en el contador del hero.
//
// "filtro" define en qué categoría cae para los botones de filtro de arriba
// de la grilla. Podés reusar uno existente o inventar uno nuevo
// (ej: "landing", "turnos", "ecommerce") — los botones se generan solos
// a partir de los valores que uses acá, no hace falta tocar el HTML.

export const proyectos = [
	{
        titulo: "Arq. Alfonsina Garda",
        descripcion: "Diseño y desarrollo del sitio web profesional de una arquitecta en Córdoba: portfolio de proyectos con galería y planos, identidad visual propia, formulario de contacto, integración con WhatsApp y SEO técnico y local.",
        imagen: "/proyectos/arquitectura.webp",
        tags: ["Astro", "TailwindCSS", "TypeScript", "Supabase", "Vercel", "Responsive Design"],
        filtro: "astro",
        enlace: "https://www.alfonsinagardaarq.com/",
        repo: "https://github.com/joelhuzuliakdev/AlfonGarda.git"
    },
    {
        titulo: "EaVision Ladero",
        descripcion: "Desarrollo de un sitio web profesional para la comercialización de drones agrícolas y la presentación de soluciones de agricultura de precisión.",
        imagen: "/proyectos/elLadero.webp",
        tags: ["Astro", "TailwindCSS", "JavaScript", "Responsive Design"],
        filtro: "astro",
        enlace: "https://www.eavisionladero.com.ar/",
        repo: "https://github.com/joelhuzuliakdev/Eavision.git"
    },
	{
		titulo: "Dermalosophy Alviteclat – Web profesional para centro de estética",
		descripcion: "Sitio web desarrollado para marca de estética con presentación de servicios, información de tratamientos y diseño enfocado en la experiencia del usuario. Optimizado para transmitir confianza y facilitar el contacto con clientes potenciales.",
		imagen: "/proyectos/dermalosophy.webp",
		tags: ["Astro", "TailwindCSS", "JavaScript", "Web Corporativa", "Responsive Design", "UI/UX"],
		filtro: "astro",
		enlace: "https://www.dermalosophyalviteclat.com/",
		repo: "https://github.com/joelhuzuliakdev/eclatEspa-a"
	},
	{
		titulo: "Website corporativo para empresa de seguridad y alarmas",
		descripcion: "Diseño y desarrollo de un sitio web moderno para una empresa de seguridad electrónica, enfocado en mejorar la presencia digital, comunicar servicios de protección residencial y comercial de forma clara y generar nuevas oportunidades de contacto y consultas de clientes.",
		imagen: "/proyectos/gmsalarmas.webp",
		tags: ["Astro", "TailwindCSS", "Corporate Website", "Business Website", "Responsive Design", "SEO Friendly"],
		filtro: "astro",
		enlace: "https://www.gmsalarmas.com/",
		repo: "https://github.com/joelhuzuliakdev/GMSSeguro"
	},
	{
		titulo: "Web profesional para estudio de arquitectura",
		descripcion: "Landing page moderna optimizada para captar clientes. Incluye proyectos, servicios y formulario de contacto. Diseñada con Astro y Tailwind.",
		imagen: "/proyectos/arquitectura.webp",
		tags: ["Astro", "Tailwind", "Responsive", "Landing Page", "SEO optimizado", "Alta performance", "WhatsApp integrado"],
		filtro: "astro",
		enlace: "https://demo-arquitectura-bay.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoArquitectura"
	},
	{
		titulo: "Sistema de turnos para barbería",
		descripcion: "Web profesional con sistema de reservas online y confirmación por WhatsApp.",
		imagen: "/proyectos/barberia.webp",
		tags: ["Astro", "Tailwind", "Responsive", "Sistema de turnos", "WhatsApp integrado", "SEO optimizado"],
		filtro: "astro",
		enlace: "https://demo-barberia-eight.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoBarberia"
	},
	{
		titulo: "Landing Page para Clínica Odontológica",
		descripcion: "Diseño y desarrollo de una landing page profesional para consultorio odontológico. Enfocada en conversión y captación de pacientes mediante integración directa con WhatsApp, estructura optimizada para SEO y diseño responsive. Se trabajó una interfaz moderna, clara y orientada a generar más consultas.",
		imagen: "/proyectos/odontologia.webp",
		tags: ["Astro", "TailwindCSS", "JavaScript", "Responsive Design", "SEO Básico", "UI/UX"],
		filtro: "astro",
		enlace: "https://demo-odontologia.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoOdontologia"
	},
	{
		titulo: "Web empresarial para empresa de seguridad",
		descripcion: "Diseño y desarrollo de sitio web moderno para empresa de seguridad, enfocado en mejorar la presencia digital, mostrar servicios de vigilancia y protección de manera clara, y generar nuevas oportunidades de contacto comercial.",
		imagen: "/proyectos/instalaciones.webp",
		tags: ["Astro", "TailwindCSS", "Corporate Website", "Business Website", "Responsive Design", "SEO Friendly"],
		filtro: "astro",
		enlace: "https://demo-seguridad.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoSeguridad"
	},
	{
		titulo: "Sitio web profesional para psicólogos",
		descripcion: "Diseño y desarrollo de un sitio web moderno para profesionales de la psicología. La página está pensada para transmitir confianza y cercanía, presentar servicios de terapia, especialidades y facilitar el contacto con pacientes mediante una experiencia clara, accesible y totalmente responsive.",
		imagen: "/proyectos/psicologo.webp",
		tags: ["Astro", "TailwindCSS", "Corporate Website", "Business Website", "Responsive Design", "SEO Friendly"],
		filtro: "astro",
		enlace: "https://demo-psicologo.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/DemoPsicologo"
	},
	{
		titulo: "Sitio web para empresa agrícola",
		descripcion: "Diseño y desarrollo de un sitio web moderno para una empresa del sector agropecuario. La página está enfocada en presentar la empresa, mostrar cultivos, servicios y tecnología aplicada al campo, mejorando la presencia digital y facilitando el contacto con productores y clientes.",
		imagen: "/proyectos/agricola.webp",
		tags: ["Astro", "TailwindCSS", "Agriculture Website", "Business Website", "Responsive Design", "SEO Friendly"],
		filtro: "astro",
		enlace: "https://agricola-demo.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/agricolaDemo"
	},
	{
		titulo: "Catálogo online para tienda de celulares",
		descripcion: "Diseño y desarrollo de un sitio web moderno para una tienda de celulares y accesorios. La página funciona como catálogo digital para mostrar productos, destacar marcas y facilitar consultas rápidas mediante botones de contacto directo a WhatsApp, ofreciendo una experiencia clara, rápida y totalmente responsive.",
		imagen: "/proyectos/celulares.webp",
		tags: ["Astro", "TailwindCSS", "Product Catalog", "Tech Store", "Responsive Design", "SEO Friendly"],
		filtro: "astro",
		enlace: "https://demo-celulares.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoCelulares"
	},
];

export const skills = [
	{ nombre: "React / Next.js", nivel: 90, icono: "⚛️" },
	{ nombre: "TypeScript", nivel: 85, icono: "📘" },
	{ nombre: "CSS / Tailwind", nivel: 95, icono: "🎨" },
	{ nombre: "Astro", nivel: 80, icono: "🚀" },
	{ nombre: "Node.js", nivel: 75, icono: "🌿" },
];