export default {
  name: 'landingInversion',
  type: 'document',
  title: 'Contenido Landing Inversión',
  fields: [
    {
      name: 'tituloPrincipal',
      type: 'string',
      title: 'Título Principal',
      description: 'Ej: Construye tu patrimonio en dólares: Inversión sólida y segura'
    },
    {
      name: 'descripcion',
      type: 'text',
      title: 'Párrafo de introducción',
      description: 'El texto donde explicas de qué trata la mentoría.'
    },
    {
      name: 'ventajas',
      type: 'array',
      title: 'Lista de Ventajas',
      description: 'Agrega aquí los beneficios (los que llevarán el cotejo verde).',
      of: [{ type: 'string' }]
    },
    {
      name: 'fotoPerfil',
      type: 'image',
      title: 'Foto de Perfil',
      options: {
        hotspot: true, // Esto te permitirá recortar y centrar la foto desde Sanity
      }
    },
    {
      name: 'enlaceWhatsApp',
      type: 'url',
      title: 'Enlace del Canal de WhatsApp',
      description: 'Ej: https://wa.link/tu-enlace'
    }
  ]
}