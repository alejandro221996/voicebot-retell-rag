import { searchMockKnowledge } from './mock-data'
import { generateMockResponse } from './mock-llm'

export async function searchKnowledge(question: string) {
  try {
    console.log('🔍 Buscando:', question)
    const documents = searchMockKnowledge(question)
    
    if (!documents || documents.length === 0) {
      return {
        answer: 'No tengo información suficiente sobre eso. ¿Deseas hablar con un asesor humano?',
        hasContext: false,
      }
    }
    
    const context = documents.map(doc => doc.content).join('\n\n')
    const answer = generateMockResponse(question, context)
    
    console.log('✅ Respuesta:', answer)
    
    return {
      answer,
      hasContext: true,
    }
  } catch (error) {
    console.error('❌ Error:', error)
    return {
      answer: 'Ocurrió un error al procesar tu consulta. Por favor, intenta de nuevo.',
      hasContext: false,
    }
  }
}
