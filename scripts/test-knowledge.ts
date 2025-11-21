import { searchKnowledge } from '../lib/knowledge'

const testQuestions = [
  "¿Cuáles son sus horarios de atención?",
  "¿Qué servicios ofrecen?",
  "¿Cómo puedo contactar soporte?",
  "¿Cuánto cuesta?",
  "¿Aceptan tarjetas de crédito?"
]

async function testKnowledgeSystem() {
  console.log('🧪 Probando sistema de conocimiento...\n')
  
  for (const question of testQuestions) {
    console.log(`❓ Pregunta: ${question}`)
    
    try {
      const result = await searchKnowledge(question)
      console.log(`✅ Respuesta: ${result.answer}`)
      console.log(`📊 Tiene contexto: ${result.hasContext}`)
    } catch (error) {
      console.log(`❌ Error: ${error}`)
    }
    
    console.log('---\n')
  }
}

if (require.main === module) {
  testKnowledgeSystem()
}