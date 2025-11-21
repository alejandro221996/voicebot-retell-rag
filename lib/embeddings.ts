import { createClient } from '@supabase/supabase-js'
import OpenAI from 'openai'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
)

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function addDocument(content: string, metadata?: any) {
  try {
    // Generar embedding
    const embeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: content,
    })
    
    const embedding = embeddingResponse.data[0].embedding
    
    // Insertar en Supabase
    const { data, error } = await supabase
      .from('documents')
      .insert({
        content,
        embedding,
        metadata,
      })
      .select()
    
    if (error) throw error
    
    return data[0]
  } catch (error) {
    console.error('Error adding document:', error)
    throw error
  }
}

export async function addMultipleDocuments(documents: Array<{ content: string; metadata?: any }>) {
  const results = []
  
  for (const doc of documents) {
    try {
      const result = await addDocument(doc.content, doc.metadata)
      results.push(result)
    } catch (error) {
      console.error('Error adding document:', error)
    }
  }
  
  return results
}
