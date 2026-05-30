export default {
  name: 'landingInversion',
  type: 'document',
  title: '🎯 Landing Inversión',
  groups: [
    { name: 'textos', title: '📝 Textos Principales' },
    { name: 'ventajas', title: '✅ Ventajas y Desventajas' },
    { name: 'testimonios', title: '⭐ Testimonios' },
    { name: 'faq', title: '❓ Preguntas Frecuentes' },
    { name: 'multimedia', title: '🖼️ Multimedia' },
    { name: 'enlaces', title: '🔗 Enlaces y Legales' },
  ],
  fields: [
    { name: 'tituloPrincipal', type: 'string', title: 'Título Principal', group: 'textos' },
    { name: 'descripcion', type: 'text', title: 'Sobre mí / Introducción', group: 'textos', rows: 4 },
    { name: 'textoFooter', type: 'string', title: 'Texto Footer', group: 'textos' },
    { 
      name: 'fotoPerfil', type: 'image', title: 'Foto del Mentor', group: 'multimedia', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Texto Alternativo (SEO)' }]
    },
    { name: 'ventajas', type: 'array', title: '¿Qué ventajas obtendrás?', group: 'ventajas', of: [{ type: 'string' }] },
    // --- NUEVO: LO QUE ELIMINAS ---
    { name: 'loQueEliminas', type: 'array', title: 'Lo que eliminas al trabajar conmigo', group: 'ventajas', of: [{ type: 'string' }] },
    
    {
      name: 'testimonios', type: 'array', title: 'Testimonios', group: 'testimonios',
      of: [
        { type: 'object', fields: [{ name: 'texto', type: 'text', title: 'Testimonio' }, { name: 'autor', type: 'string', title: 'Nombre' }, { name: 'pais', type: 'string', title: 'País' }] }
      ]
    },
    {
      name: 'faqs', type: 'array', title: 'Preguntas Frecuentes', group: 'faq',
      of: [
        { type: 'object', fields: [{ name: 'pregunta', type: 'string', title: 'Pregunta' }, { name: 'respuesta', type: 'text', title: 'Respuesta' }] }
      ]
    },
    { name: 'enlaceWhatsApp', type: 'url', title: 'WhatsApp (Botón)', group: 'enlaces' },
    { name: 'linkInstagram', type: 'url', title: 'Instagram', group: 'enlaces' },
    { name: 'linkYouTube', type: 'url', title: 'YouTube', group: 'enlaces' },
    { name: 'linkTikTok', type: 'url', title: 'TikTok', group: 'enlaces' },
    { name: 'linkFacebook', type: 'url', title: 'Facebook', group: 'enlaces' },
    { name: 'politicaPrivacidad', type: 'text', title: 'Política de Privacidad', group: 'enlaces' },
    { name: 'terminosCondiciones', type: 'text', title: 'Términos y Condiciones', group: 'enlaces' }
  ]
}