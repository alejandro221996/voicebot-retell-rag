// Simulador de respuestas LLM sin OpenAI
export function generateMockResponse(question: string, context: string): string {
  if (!context || context.trim().length === 0) {
    return 'No tengo información suficiente sobre eso. ¿Deseas hablar con un asesor humano?'
  }
  
  // Respuestas simples basadas en el contexto
  const lowerQuestion = question.toLowerCase()
  
  if (lowerQuestion.includes('colegiatura') || lowerQuestion.includes('precio') || lowerQuestion.includes('costo')) {
    if (context.includes('7,500')) {
      return 'La colegiatura mensual es de 7,500 pesos mexicanos. Este costo incluye acceso a todas las instalaciones y materiales digitales.'
    }
  }
  
  if (lowerQuestion.includes('horario') || lowerQuestion.includes('hora')) {
    if (context.includes('8:00 AM')) {
      return 'Las clases son de lunes a viernes de 8:00 AM a 2:00 PM. También tenemos actividades extracurriculares de 3:00 PM a 5:00 PM.'
    }
  }
  
  if (lowerQuestion.includes('beca')) {
    if (context.includes('20%')) {
      return 'Ofrecemos becas del 20%, 50% y 100% según el desempeño académico y situación económica. Las solicitudes se realizan en marzo de cada año.'
    }
  }
  
  if (lowerQuestion.includes('inscri') || lowerQuestion.includes('admis')) {
    if (context.includes('formulario')) {
      return 'El proceso de inscripción tiene 4 pasos: primero llenar el formulario en línea, luego presentar el examen de admisión, después una entrevista con el director, y finalmente entregar los documentos requeridos.'
    }
  }
  
  if (lowerQuestion.includes('deport') || lowerQuestion.includes('instalacion')) {
    if (context.includes('fútbol')) {
      return 'Contamos con excelentes instalaciones deportivas: cancha de fútbol, básquetbol, alberca semi-olímpica y gimnasio completamente equipado.'
    }
  }
  
  if (lowerQuestion.includes('cafetería') || lowerQuestion.includes('comida')) {
    if (context.includes('menú')) {
      return 'La cafetería ofrece menú balanceado de lunes a viernes. El menú completo cuesta 85 pesos y está disponible de 7:00 AM a 4:00 PM.'
    }
  }
  
  if (lowerQuestion.includes('transporte') || lowerQuestion.includes('camión')) {
    if (context.includes('rutas')) {
      return 'Tenemos servicio de transporte escolar con 15 rutas disponibles. El costo mensual es de 1,200 pesos e incluye seguro de viajero.'
    }
  }
  
  // Respuesta genérica con el contexto
  return `Según nuestra información: ${context.split('.')[0]}.`
}
