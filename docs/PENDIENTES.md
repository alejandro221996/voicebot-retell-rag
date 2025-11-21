# ✅ Tareas Pendientes

## 🔴 Crítico - Antes de Ejecutar

### 1. Configurar Variables de Entorno
Edita `.env.local` con tus credenciales reales:

```bash
# Retell AI
RETELL_API_KEY=tu_api_key_real
RETELL_AGENT_ID=tu_agent_id_real

# Supabase
SUPABASE_URL=tu_supabase_url
SUPABASE_ANON_KEY=tu_supabase_anon_key

# OpenAI
OPENAI_API_KEY=tu_openai_api_key
```

### 2. Setup de Supabase
Ejecuta el SQL del README.md en tu proyecto de Supabase:
- Habilitar extensión pgvector
- Crear tabla `documents`
- Crear función `match_documents`

### 3. Configurar Agente de Retell
Sigue la guía en `docs/setup-retell.md`:
- Crear agente
- Configurar system prompt
- Agregar custom tool `search_knowledge`
- Obtener Agent ID y API Key

### 4. Poblar Base de Conocimiento
Ejecuta el script de ejemplo:
```bash
npx tsx scripts/seed-knowledge.ts
```

O crea tus propios documentos usando `lib/embeddings.ts`

## 🟡 Importante - Mejoras

### 5. Actualizar lib/retell.ts
Cambiar de mock a llamada real de Retell API:
```typescript
// Reemplazar el código mock con:
const response = await axios.post(
  'https://api.retellai.com/v2/create-web-call',
  { agent_id: RETELL_AGENT_ID },
  { headers: { 'Authorization': `Bearer ${RETELL_API_KEY}` } }
)
```

### 6. Configurar Webhook de Retell
En el dashboard de Retell, configura el webhook URL:
```
https://tu-dominio.com/api/retell-webhook
```

### 7. Testing
- Probar flujo completo de conversación
- Verificar búsqueda en knowledge base
- Validar respuestas sin alucinaciones

## 🟢 Opcional - Fase 2

### 8. Analytics
- Agregar logging de conversaciones
- Métricas de uso
- Dashboard de estadísticas

### 9. Mejoras de UX
- Historial de conversaciones
- Transcripción en tiempo real
- Feedback del usuario

### 10. Optimizaciones
- Caché de respuestas frecuentes
- Rate limiting
- Error handling mejorado

## 📝 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Producción
npm start

# Poblar KB
npx tsx scripts/seed-knowledge.ts
```

## 🚀 Orden de Ejecución

1. ✅ Configurar `.env.local`
2. ✅ Setup Supabase (SQL)
3. ✅ Configurar Retell Agent
4. ✅ Poblar base de conocimiento
5. ✅ Actualizar `lib/retell.ts` (quitar mock)
6. ✅ `npm run dev`
7. ✅ Probar en http://localhost:3000
