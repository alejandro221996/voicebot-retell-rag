/**
 * Script para poblar la base de conocimiento
 * Ejecutar: npx tsx scripts/seed-knowledge.ts
 */

import { addMultipleDocuments } from '../lib/embeddings'

const sampleDocuments = [
  {
    content: 'La colegiatura mensual es de 7,500 MXN. Incluye acceso a todas las instalaciones y materiales digitales.',
    metadata: { category: 'precios', topic: 'colegiatura' }
  },
  {
    content: 'El horario de clases es de lunes a viernes de 8:00 AM a 2:00 PM. Las actividades extracurriculares son de 3:00 PM a 5:00 PM.',
    metadata: { category: 'horarios', topic: 'clases' }
  },
  {
    content: 'Ofrecemos becas del 20%, 50% y 100% según el desempeño académico y situación económica. La solicitud se realiza en marzo de cada año.',
    metadata: { category: 'becas', topic: 'financiamiento' }
  },
  {
    content: 'El proceso de inscripción incluye: 1) Llenar formulario en línea, 2) Presentar examen de admisión, 3) Entrevista con director, 4) Entrega de documentos.',
    metadata: { category: 'admisiones', topic: 'proceso' }
  },
  {
    content: 'Contamos con instalaciones deportivas: cancha de fútbol, básquetbol, alberca semi-olímpica y gimnasio equipado.',
    metadata: { category: 'instalaciones', topic: 'deportes' }
  },
]

async function seed() {
  console.log('🌱 Iniciando población de base de conocimiento...')
  
  try {
    const results = await addMultipleDocuments(sampleDocuments)
    console.log(`✅ Se agregaron ${results.length} documentos exitosamente`)
  } catch (error) {
    console.error('❌ Error:', error)
  }
}

seed()
