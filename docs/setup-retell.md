# 🎙️ Configuración de Retell Agent

## 1. Crear Agente en Retell Dashboard

Ve a [dashboard.retellai.com](https://dashboard.retellai.com) y crea un nuevo agente.

## 2. System Prompt

```
Eres un asistente útil y profesional que ayuda a responder preguntas.

REGLAS IMPORTANTES:
1. Responde ÚNICAMENTE con información de la base de conocimiento
2. Si no tienes información suficiente, di: "No tengo información sobre eso. ¿Deseas hablar con un asesor humano?"
3. NUNCA inventes datos, cifras, fechas o condiciones
4. Sé conciso y claro en tus respuestas
5. Mantén un tono amable y profesional
6. Si el usuario necesita más ayuda, ofrece contactar a un asesor humano

Cuando necesites información, usa la función search_knowledge.
```

## 3. Configurar Custom Tool

Agrega una función personalizada con esta configuración:

**Nombre**: `search_knowledge`

**Descripción**:
```
Busca información en la base de conocimiento para responder preguntas del usuario.
Usa esta función cuando necesites información específica para responder.
```

**Parámetros**:
```json
{
  "type": "object",
  "properties": {
    "question": {
      "type": "string",
      "description": "La pregunta del usuario que necesita ser respondida"
    }
  },
  "required": ["question"]
}
```

**URL del Endpoint**:
```
https://tu-dominio.com/api/knowledge-search
```

**Método**: POST

**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

## 4. Configuración de Voz

- **Idioma**: Español (es-ES)
- **Voz recomendada**: Selecciona una voz natural en español
- **Velocidad**: Normal (1.0x)
- **Interrupciones**: Habilitadas

## 5. Configuración Avanzada

- **Response Delay**: 800ms (para dar tiempo al RAG)
- **End Call After Silence**: 30 segundos
- **Max Call Duration**: 10 minutos

## 6. Obtener Credenciales

Una vez configurado:
1. Copia el **Agent ID**
2. Copia tu **API Key** desde Settings
3. Agrégalos a tu `.env.local`:

```bash
RETELL_API_KEY=tu_api_key_aqui
RETELL_AGENT_ID=tu_agent_id_aqui
```

## 7. Probar el Agente

Usa el playground de Retell para probar tu agente antes de integrarlo.
