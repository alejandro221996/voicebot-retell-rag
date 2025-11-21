# 🏗️ Arquitectura del Sistema

## Flujo de Datos

```
Usuario (Browser) → Frontend Next.js + Retell SDK → Backend API
                                                    ↓
                                            Retell API (WebRTC)
                                                    ↓
                                            Retell Agent (STT + LLM)
                                                    ↓
                                            /api/knowledge-search
                                                    ↓
                                            Supabase + pgvector
                                                    ↓
                                            OpenAI GPT-4
                                                    ↓
                                            Retell TTS → Usuario
```

## Componentes Principales

### 1. Frontend (Next.js + React)
- Landing page (`app/page.tsx`)
- Sala de voz (`app/voice-room/page.tsx`)
- Retell Web SDK para WebRTC

### 2. Backend API
- `POST /api/create-web-call` - Crear sesión Retell
- `POST /api/knowledge-search` - Búsqueda RAG
- `POST /api/retell-webhook` - Eventos de Retell

### 3. Sistema RAG
- Vector embeddings (OpenAI)
- Vector database (Supabase + pgvector)
- LLM para generación (GPT-4)

### 4. Retell AI
- Speech-to-Text
- Text-to-Speech
- WebRTC para audio en tiempo real

## Seguridad

Todas las credenciales server-side:
- `RETELL_API_KEY`
- `OPENAI_API_KEY`
- `SUPABASE_ANON_KEY`

## Costos Estimados

Por conversación (5 min):
- Retell: ~$0.10
- OpenAI Embeddings: ~$0.001
- OpenAI GPT-4: ~$0.05
- **Total**: ~$0.15
