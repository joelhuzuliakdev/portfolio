// Datos generales del sitio. Todo el SEO (title, Open Graph, datos
// estructurados, sitemap) sale de acá: si cambiás algo, cambialo solo en
// este archivo.

export const site = {
	// ⚠️ Poné acá tu dominio real (sin barra al final). También en astro.config.mjs.
	url: "https://joelhuzuliak.dev",

	nombre: "Joel Huzuliak",
	rol: "Desarrollador Frontend",
	ubicacion: { ciudad: "Córdoba", region: "Córdoba", pais: "AR", paisNombre: "Argentina" },

	title: "Joel Huzuliak | Desarrollador Frontend y Diseño Web en Córdoba",
	description:
		"Soy Joel Huzuliak, desarrollador frontend en Córdoba, Argentina. Diseño y desarrollo sitios web rápidos y optimizados para SEO con Astro, React y TypeScript para profesionales y empresas.",
	ogImage: "/og-image.png",
	locale: "es_AR",

	email: "joelhuzuliakdev@outlook.com",
	whatsapp: "5493572548014",
	cv: "/cv-joel-huzuliak.pdf",

	redes: {
		github: "https://github.com/joelhuzuliakdev",
		// ⚠️ Tenías dos URLs distintas de LinkedIn. Dejé esta; verificá que sea la correcta.
		linkedin: "https://www.linkedin.com/in/joel-huzuliak-837540288/",
		instagram: "https://www.instagram.com/joelwebdev/",
	},

		formspree: "https://formspree.io/f/xzdaapzz",

	// Mensaje que aparece escrito cuando alguien toca un botón de WhatsApp
	mensajeWhatsapp: "Hola Joel, vi tu portfolio y quiero consultarte por una página web.",
};

export const waLink = (texto = site.mensajeWhatsapp) =>
	`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;