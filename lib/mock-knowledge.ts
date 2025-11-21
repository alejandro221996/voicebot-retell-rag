// Base de conocimiento simulada
const mockKnowledge = [
  {
    id: 1,
    content: "Nuestros horarios de atención son de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM. Los domingos permanecemos cerrados.",
    metadata: { category: "horarios", source: "info_general" },
    similarity: 0.95
  },
  {
    id: 2,
    content: "Ofrecemos servicios de consultoría en tecnología, desarrollo de software, transformación digital, y soporte técnico especializado. Nuestros servicios incluyen desarrollo web, aplicaciones móviles y consultoría IT.",
    metadata: { category: "servicios", source: "info_general" },
    similarity: 0.92
  },
  {
    id: 3,
    content: "Para contactar soporte técnico, puedes llamar al +1-800-SUPPORT o enviar un email a soporte@empresa.com. Tiempo de respuesta: 24 horas. También puedes contactarnos para ayuda y asistencia.",
    metadata: { category: "contacto", source: "soporte" },
    similarity: 0.88
  },
  {
    id: 4,
    content: "Nuestros precios varían según el proyecto. Ofrecemos consultas gratuitas de 30 minutos para evaluar tus necesidades específicas. Los costos dependen del alcance y complejidad.",
    metadata: { category: "precios", source: "comercial" },
    similarity: 0.85
  },
  {
    id: 5,
    content: "Aceptamos pagos con tarjeta de crédito, débito, transferencia bancaria y PayPal. Ofrecemos planes de pago flexibles. Sí aceptamos tarjetas de crédito y otros métodos de pago.",
    metadata: { category: "pagos", source: "comercial" },
    similarity: 0.82
  },
  {
    id: 6,
    content: "Nuestra garantía cubre 90 días en servicios de desarrollo y 30 días en consultoría. Soporte post-venta incluido.",
    metadata: { category: "garantia", source: "politicas" },
    similarity: 0.79
  }
]

export async function searchKnowledge(query: string, limit: number = 3): Promise<any[]> {
  const q = query.toLowerCase()
  
  // Búsqueda por categoría primero
  let categoryResults: any[] = []
  
  if (q.includes('horario') || q.includes('hora') || q.includes('atencion')) {
    categoryResults = mockKnowledge.filter(doc => doc.metadata.category === 'horarios')
  } else if (q.includes('servicio') || q.includes('ofrecen') || q.includes('hacen')) {
    categoryResults = mockKnowledge.filter(doc => doc.metadata.category === 'servicios')
  } else if (q.includes('contacto') || q.includes('soporte') || q.includes('contactar')) {
    categoryResults = mockKnowledge.filter(doc => doc.metadata.category === 'contacto')
  } else if (q.includes('precio') || q.includes('costo') || q.includes('cuanto') || q.includes('cuesta')) {
    categoryResults = mockKnowledge.filter(doc => doc.metadata.category === 'precios')
  } else if (q.includes('tarjeta') || q.includes('pago') || q.includes('aceptan')) {
    categoryResults = mockKnowledge.filter(doc => doc.metadata.category === 'pagos')
  }
  
  if (categoryResults.length > 0) {
    return categoryResults.slice(0, limit)
  }
  
  // Si no hay coincidencia por categoría, usar búsqueda por palabras clave
  const keywords = query.toLowerCase().split(/\s+/).filter(word => word.length > 2)
  
  const results = mockKnowledge
    .map(doc => ({
      ...doc,
      similarity: calculateSimilarity(doc.content.toLowerCase(), keywords)
    }))
    .filter(doc => doc.similarity > 0.1)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
  
  return results
}

function calculateSimilarity(content: string, keywords: string[]): number {
  const contentWords = content.toLowerCase().split(/\s+/)
  let matches = 0
  
  keywords.forEach(keyword => {
    if (keyword.length > 3) { // Solo palabras más significativas
      // Buscar coincidencias exactas o que la palabra contenga el keyword completo
      if (contentWords.some(word => 
        word === keyword || 
        (word.length > keyword.length && word.includes(keyword))
      )) {
        matches++
      }
    }
  })
  
  return keywords.length > 0 ? matches / keywords.length : 0
}