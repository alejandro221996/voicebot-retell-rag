import { addMultipleDocuments } from '../lib/embeddings'

// Datos de ejemplo - reemplaza con tu contenido real
const sampleDocuments = [
  {
    content: "Nuestros horarios de atención son de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM.",
    metadata: { category: "horarios", source: "info_general" }
  },
  {
    content: "Ofrecemos servicios de consultoría en tecnología, desarrollo de software y transformación digital.",
    metadata: { category: "servicios", source: "info_general" }
  },
  {
    content: "Para contactar soporte técnico, puedes llamar al +1-800-SUPPORT o enviar un email a soporte@empresa.com",
    metadata: { category: "contacto", source: "soporte" }
  },
  {
    content: "Nuestros precios varían según el proyecto. Ofrecemos consultas gratuitas de 30 minutos para evaluar tus necesidades.",
    metadata: { category: "precios", source: "comercial" }
  }
]

async function populateKnowledge() {
  try {
    console.log('🚀 Iniciando carga de documentos...')
    
    const results = await addMultipleDocuments(sampleDocuments)
    
    console.log(`✅ Se cargaron ${results.length} documentos exitosamente`)
    console.log('Documentos:', results.map(r => ({ id: r.id, content: r.content.substring(0, 50) + '...' })))
    
  } catch (error) {
    console.error('❌ Error al cargar documentos:', error)
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  populateKnowledge()
}

export { populateKnowledge }