export default {
  name: 'landingInversion',
  type: 'document',
  title: '🎯 Landing Inversión',
  groups: [
    { name: 'textos', title: '📝 Textos Principales' },
    { name: 'ventajas', title: '✅ Beneficios' },
    { name: 'multimedia', title: '🖼️ Multimedia' },
    { name: 'enlaces', title: '🔗 Enlaces y Redes' },
  ],
  fields: [
    {
      name: 'tituloPrincipal',
      type: 'string',
      title: 'Título Principal',
      group: 'textos',
      description: 'El título grande que engancha al usuario.'
    },
    {
      name: 'descripcion',
      type: 'text',
      title: 'Párrafo de Introducción',
      group: 'textos',
      rows: 3,
      description: 'Subtítulo o texto que acompaña al título.'
    },
    {
      name: 'textoFooter',
      type: 'string',
      title: 'Texto del Pie de Página (Footer)',
      group: 'textos',
      description: 'Ej: codemagnum. Todos los derechos reservados.'
    },
    {
      name: 'fotoPerfil',
      type: 'image',
      title: 'Foto del Mentor',
      group: 'multimedia',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Texto Alternativo (SEO)',
          options: { isHighlighted: true }
        }
      ]
    },
    {
      name: 'ventajas',
      type: 'array',
      title: 'Lista de Beneficios',
      group: 'ventajas',
      of: [{ type: 'string' }]
    },
    {
      name: 'enlaceWhatsApp',
      type: 'url',
      title: 'WhatsApp (Botón Principal)',
      group: 'enlaces'
    },
    {
      name: 'linkInstagram',
      type: 'url',
      title: 'Instagram',
      group: 'enlaces'
    },
    {
      name: 'linkYouTube',
      type: 'url',
      title: 'YouTube',
      group: 'enlaces'
    },
    {
      name: 'linkTikTok',
      type: 'url',
      title: 'TikTok',
      group: 'enlaces'
    },
    {
      name: 'linkFacebook',
      type: 'url',
      title: 'Facebook',
      group: 'enlaces'
    }
  ],
  preview: {
    select: {
      title: 'tituloPrincipal',
      subtitle: 'descripcion',
      media: 'fotoPerfil'
    }
  }
}