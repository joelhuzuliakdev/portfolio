// Servicios que ofrecés. Se muestran como tarjetas y también se
// agregan a los datos estructurados para Google.
// "icono" es el nombre de un ícono de src/components/Icon.astro.

export const servicios = [
	{
		titulo: "Landing page",
		descripcion: "Una página clara y rápida para presentar tu negocio y que los visitantes te escriban.",
		incluye: ["Diseño a medida", "Botón de WhatsApp", "Formulario de contacto", "SEO básico"],
		icono: "layout",
	},
	{
		titulo: "Web con turnos online",
		descripcion: "Tus clientes eligen día y horario solos, y el turno te llega confirmado por WhatsApp.",
		incluye: ["Elección de servicio y horario", "Confirmación por WhatsApp", "Diseño a medida", "Ideal salud y estética"],
		icono: "calendar",
	},
	{
		titulo: "Catálogo con WhatsApp",
		descripcion: "Mostrá tus productos con fotos y precios, y recibí los pedidos directo en tu WhatsApp.",
		incluye: ["Productos por categoría", "Consulta por producto", "Fácil de actualizar", "Sin comisiones"],
		icono: "bag",
	},
	{
		titulo: "SEO local",
		descripcion: "Que te encuentren en Google cuando buscan tu servicio en tu ciudad.",
		incluye: ["SEO técnico", "Velocidad optimizada", "Datos estructurados", "Sitemap y Search Console"],
		icono: "search",
	},
];