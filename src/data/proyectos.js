// Proyectos del portfolio.
// Para agregar uno: copiá un objeto y completá los campos.
//
// - imagen: nombre del archivo dentro de src/assets/proyectos/
//   (Astro la optimiza y genera tamaños responsive automáticamente).
// - tipo: "cliente" (sitio real en producción) o "demo".
//   Los botones de filtro salen solos de este campo.

export const proyectos = [
	{
		titulo: "Alfonsina Garda Arquitectura",
		descripcion:
			"Sitio profesional para una arquitecta en Córdoba: portfolio con galería y planos, identidad visual propia, formulario con Supabase y SEO local.",
		imagen: "arquitectura.webp",
		tags: ["Astro", "TypeScript", "Tailwind", "Supabase"],
		tipo: "cliente",
		enlace: "https://www.alfonsinagardaarq.com/",
		repo: "https://github.com/joelhuzuliakdev/AlfonGarda",
	},
	{
		titulo: "EaVision Ladero",
		descripcion:
			"Web comercial para un distribuidor de drones agrícolas: catálogo de equipos y soluciones de agricultura de precisión con contacto directo.",
		imagen: "elLadero.webp",
		tags: ["Astro", "Tailwind", "JavaScript"],
		tipo: "cliente",
		enlace: "https://www.eavisionladero.com.ar/",
		repo: "https://github.com/joelhuzuliakdev/Eavision",
	},
	{
		titulo: "Dermalosophy Alviteclat",
		descripcion:
			"Sitio para un centro de estética: servicios y tratamientos presentados con claridad y un recorrido pensado para que la visita termine en una consulta.",
		imagen: "dermalosophy.webp",
		tags: ["Astro", "Tailwind", "JavaScript"],
		tipo: "cliente",
		enlace: "https://www.dermalosophyalviteclat.com/",
		repo: "https://github.com/joelhuzuliakdev/eclatEspa-a",
	},
	{
		titulo: "GMS Alarmas",
		descripcion:
			"Web corporativa para una empresa de seguridad electrónica que comunica sus servicios residenciales y comerciales y canaliza pedidos de presupuesto.",
		imagen: "gmsalarmas.webp",
		tags: ["Astro", "Tailwind"],
		tipo: "cliente",
		enlace: "https://www.gmsalarmas.com/",
		repo: "https://github.com/joelhuzuliakdev/GMSSeguro",
	},
	{
		titulo: "Barbería con turnos online",
		descripcion:
			"Sistema de reservas: el cliente elige servicio, día y horario, y el turno se confirma por WhatsApp.",
		imagen: "barberia.webp",
		tags: ["Astro", "Tailwind", "JavaScript"],
		tipo: "demo",
		enlace: "https://demo-barberia-eight.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoBarberia",
	},
	{
		titulo: "Clínica odontológica",
		descripcion:
			"Landing orientada a conversión para un consultorio: tratamientos, confianza y turnos por WhatsApp en pocos clics.",
		imagen: "odontologia.webp",
		tags: ["Astro", "Tailwind", "JavaScript"],
		tipo: "demo",
		enlace: "https://demo-odontologia.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoOdontologia",
	},
	{
		titulo: "Consultorio de psicología",
		descripcion:
			"Sitio cálido y accesible para profesionales de la salud mental: especialidades, modalidad de terapia y contacto simple.",
		imagen: "psicologo.webp",
		tags: ["Astro", "Tailwind"],
		tipo: "demo",
		enlace: "https://demo-psicologo.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/DemoPsicologo",
	},
	{
		titulo: "Empresa agropecuaria",
		descripcion:
			"Web institucional para el sector agro: cultivos, servicios y tecnología aplicada al campo, con contacto para productores.",
		imagen: "agricola.webp",
		tags: ["Astro", "Tailwind"],
		tipo: "demo",
		enlace: "https://agricola-demo.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/agricolaDemo",
	},
	{
		titulo: "Catálogo de celulares",
		descripcion:
			"Catálogo digital para una tienda de tecnología, con productos por marca y consulta directa por WhatsApp en cada artículo.",
		imagen: "celulares.webp",
		tags: ["Astro", "Tailwind", "JavaScript"],
		tipo: "demo",
		enlace: "https://demo-celulares.vercel.app/",
		repo: "https://github.com/joelhuzuliakdev/demoCelulares",
	},
];

export const tiposLabel = {
	cliente: "clientes",
	demo: "demos",
};

export const stack = ["Astro", "React", "TypeScript", "JavaScript", "Tailwind", "Node.js", "Supabase", "Git", "Figma", "Vercel"];