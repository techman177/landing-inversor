export default {
  name: 'pagina',
  title: 'Ajustes de la Landing Page',
  type: 'document',
  fields: [
    {
      name: 'fotoPerfil',
      title: 'Foto de Perfil (Tu Autoridad)',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'precioAsesoria',
      title: 'Precio de la Asesoría (USD)',
      type: 'number'
    }
  ]
}