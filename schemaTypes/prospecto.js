export default {
  name: 'prospecto',
  title: 'Prospectos de Inversión',
  type: 'document',
  fields: [
    { 
      name: 'nombre', 
      title: 'Nombre Completo', 
      type: 'string',
      validation: Rule => Rule.required().error('El nombre es obligatorio')
    },
    { 
      name: 'whatsapp', 
      title: 'Número de WhatsApp', 
      type: 'string',
      validation: Rule => Rule.required().error('El WhatsApp es obligatorio')
    },
    { 
      name: 'correo', 
      title: 'Correo Electrónico', 
      type: 'string',
      validation: Rule => Rule.required().error('El correo es obligatorio')
    },
    {
      name: 'experiencia',
      title: 'Nivel de Experiencia',
      type: 'string',
      options: {
        list: [
          { title: 'Ninguna (Empiezo desde cero)', value: 'ninguna' },
          { title: 'Básica (Conozco la teoría, pero no he invertido)', value: 'basica' },
          { title: 'Intermedia (Ya tengo cuenta en un broker)', value: 'intermedia' }
        ],
        layout: 'radio'
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'fechaRegistro',
      title: 'Fecha de Registro',
      type: 'datetime',
      initialValue: () => (new Date()).toISOString()
    }
  ],
  preview: {
    select: {
      title: 'nombre',
      subtitle: 'whatsapp'
    }
  }
}