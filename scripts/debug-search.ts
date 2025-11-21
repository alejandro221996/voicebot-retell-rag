import { searchKnowledge as mockSearch } from '../lib/mock-knowledge'

async function debugSearch() {
  const query = "¿Cuánto cuesta?"
  console.log('🔍 Query:', query)
  
  const results = await mockSearch(query, 3)
  console.log('📊 Resultados encontrados:', results.length)
  
  results.forEach((doc, i) => {
    console.log(`\n${i + 1}. ID: ${doc.id}`)
    console.log(`   Similitud: ${doc.similarity}`)
    console.log(`   Contenido: ${doc.content}`)
    console.log(`   Categoría: ${doc.metadata.category}`)
  })
}

debugSearch()