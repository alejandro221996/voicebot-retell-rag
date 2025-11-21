// Base de conocimiento simulada en memoria
export const mockKnowledgeBase = [
  {
    id: 1,
    content: 'La colegiatura mensual es de 7,500 MXN. Incluye acceso a todas las instalaciones y materiales digitales.',
    metadata: { category: 'precios', topic: 'colegiatura' },
    keywords: ['colegiatura', 'precio', 'costo', 'pagar', 'mensual', 'cuanto', 'cuánto']
  },
  {
    id: 2,
    content: 'El horario de clases es de lunes a viernes de 8:00 AM a 2:00 PM. Las actividades extracurriculares son de 3:00 PM a 5:00 PM.',
    metadata: { category: 'horarios', topic: 'clases' },
    keywords: ['horario', 'hora', 'clases', 'cuando', 'cuándo', 'tiempo']
  },
  {
    id: 3,
    content: 'Ofrecemos becas del 20%, 50% y 100% según el desempeño académico y situación económica. La solicitud se realiza en marzo de cada año.',
    metadata: { category: 'becas', topic: 'financiamiento' },
    keywords: ['beca', 'becas', 'descuento', 'apoyo', 'financiamiento']
  },
  {
    id: 4,
    content: 'El proceso de inscripción incluye: 1) Llenar formulario en línea, 2) Presentar examen de admisión, 3) Entrevista con director, 4) Entrega de documentos.',
    metadata: { category: 'admisiones', topic: 'proceso' },
    keywords: ['inscripción', 'inscribir', 'admisión', 'proceso', 'registro']
  },
  {
    id: 5,
    content: 'Contamos con instalaciones deportivas: cancha de fútbol, básquetbol, alberca semi-olímpica y gimnasio equipado.',
    metadata: { category: 'instalaciones', topic: 'deportes' },
    keywords: ['instalaciones', 'deportes', 'gimnasio', 'alberca', 'cancha']
  },
  {
    id: 6,
    content: 'La cafetería ofrece menú balanceado de lunes a viernes. Precio del menú completo: 85 MXN. Horario: 7:00 AM a 4:00 PM.',
    metadata: { category: 'servicios', topic: 'cafeteria' },
    keywords: ['cafetería', 'comida', 'menú', 'almuerzo', 'comer']
  },
  {
    id: 7,
    content: 'Transporte escolar disponible en 15 rutas. Costo mensual: 1,200 MXN. Incluye seguro de viajero.',
    metadata: { category: 'servicios', topic: 'transporte' },
    keywords: ['transporte', 'camión', 'ruta', 'autobús']
  },
]

// Búsqueda mejorada
export function searchMockKnowledge(question: string) {
  const q = question.toLowerCase()
  
  const results = mockKnowledgeBase.filter(doc => {
    // Buscar en keywords
    const matchKeyword = doc.keywords.some(kw => q.includes(kw))
    // Buscar en contenido
    const matchContent = doc.content.toLowerCase().split(' ').some(word => 
      word.length > 3 && q.includes(word)
    )
    
    return matchKeyword || matchContent
  })
  
  return results.slice(0, 3)
}
