# 🎙️ Voicebot Web con Retell + RAG

Experiencia de conversación por voz con IA y base de conocimiento.

## 🚀 Características

- ✅ Conversación por voz en tiempo real (WebRTC)
- ✅ Base de conocimiento con RAG (Retrieval Augmented Generation)
- ✅ Sin alucinaciones - respuestas verificadas
- ✅ Interfaz web moderna con Next.js
- ✅ Vector search con Supabase + pgvector

## 📋 Requisitos Previos

1. **Cuenta de Retell AI**
   - Obtén tu API Key en [retellai.com](https://retellai.com)
   - Crea un agente y obtén el Agent ID

2. **Supabase**
   - Crea un proyecto en [supabase.com](https://supabase.com)
   - Habilita la extensión pgvector
   - Crea la tabla de documentos (ver setup SQL abajo)

3. **OpenAI API Key**
   - Obtén tu key en [platform.openai.com](https://platform.openai.com)

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.local.example .env.local
# Edita .env.local con tus credenciales

# Ejecutar en desarrollo
npm run dev
```

## 📊 Setup de Supabase

Ejecuta este SQL en tu proyecto de Supabase:

```sql
-- Habilitar extensión pgvector
create extension if not exists vector;

-- Crear tabla de documentos
create table documents (
  id bigserial primary key,
  content text not null,
  embedding vector(1536),
  metadata jsonb,
  created_at timestamp with time zone default now()
);

-- Crear índice para búsqueda vectorial
create index on documents using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

-- Función de búsqueda
create or replace function match_documents(
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  content text,
  metadata jsonb,
  similarity float
)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
$$;
```

## 📝 Configurar Agente de Retell

En el dashboard de Retell, configura tu agente con:

**System Prompt:**
```
Eres un asistente útil y profesional. 

REGLAS IMPORTANTES:
1. Responde ÚNICAMENTE con información de la base de conocimiento
2. Si no tienes información, di: "No tengo información sobre eso"
3. NUNCA inventes datos, cifras o fechas
4. Sé conciso y claro
5. Si el usuario necesita más ayuda, ofrece contactar a un asesor humano
```

**Custom Tools:**
Agrega una función personalizada que llame a tu endpoint `/api/knowledge-search`

## 🎯 Uso

1. Inicia el servidor: `npm run dev`
2. Abre http://localhost:3000
3. Haz clic en "Iniciar Conversación"
4. Habla con el asistente

## 📁 Estructura del Proyecto

```
/voicebot-web
├── app/
│   ├── page.tsx              # Landing page
│   ├── voice-room/
│   │   └── page.tsx          # Sala de conversación
│   └── api/
│       ├── create-web-call/  # Crear sesión Retell
│       ├── knowledge-search/ # Búsqueda RAG
│       └── retell-webhook/   # Eventos de Retell
├── lib/
│   ├── retell.ts             # Cliente Retell
│   └── knowledge.ts          # Sistema RAG
└── components/               # Componentes reutilizables
```

## 🔧 Próximos Pasos

1. **Poblar la base de conocimiento:**
   - Crea un script para cargar documentos
   - Genera embeddings con OpenAI
   - Inserta en Supabase

2. **Mejorar el agente:**
   - Ajusta el system prompt
   - Configura custom tools en Retell
   - Prueba diferentes modelos LLM

3. **Analytics:**
   - Registra conversaciones
   - Métricas de uso
   - Feedback de usuarios

## 📚 Recursos

- [Retell AI Docs](https://docs.retellai.com)
- [Supabase Vector Docs](https://supabase.com/docs/guides/ai)
- [OpenAI Embeddings](https://platform.openai.com/docs/guides/embeddings)

## 🤝 Soporte

Para dudas o problemas, revisa la documentación o contacta al equipo de desarrollo.
