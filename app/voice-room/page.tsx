'use client'

import { useState } from 'react'
import Link from 'next/link'

type CallStatus = 'idle' | 'active' | 'ended'

export default function VoiceRoom() {
  const [status, setStatus] = useState<CallStatus>('idle')
  const [messages, setMessages] = useState<Array<{role: string, text: string}>>([])
  const [input, setInput] = useState('')
  const [isSpeaking, setIsSpeaking] = useState(false)

  const startCall = () => {
    setStatus('active')
    const greeting = '¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte?'
    setMessages([{role: 'assistant', text: greeting}])
    speak(greeting)
  }

  const speak = (text: string) => {
    setIsSpeaking(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'es-ES'
    utterance.rate = 1.0
    utterance.onend = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const isFarewell = (text: string): boolean => {
    const farewells = ['adios', 'adiós', 'chao', 'hasta luego', 'nos vemos', 'bye', 'gracias', 'eso es todo']
    return farewells.some(word => text.toLowerCase().includes(word))
  }

  const sendMessage = async () => {
    if (!input.trim()) return
    
    const userMessage = input
    setMessages(prev => [...prev, {role: 'user', text: userMessage}])
    setInput('')
    
    // Detectar despedida
    if (isFarewell(userMessage)) {
      const farewell = '¡Hasta pronto! Fue un gusto ayudarte. Que tengas un excelente día.'
      setMessages(prev => [...prev, {role: 'assistant', text: farewell}])
      speak(farewell)
      setTimeout(() => setStatus('ended'), 3000)
      return
    }
    
    try {
      const response = await fetch('/api/knowledge-search', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question: userMessage})
      })
      
      const data = await response.json()
      setMessages(prev => [...prev, {role: 'assistant', text: data.answer}])
      speak(data.answer)
    } catch (error) {
      const errorMsg = 'Error al procesar tu pregunta'
      setMessages(prev => [...prev, {role: 'assistant', text: errorMsg}])
    }
  }

  const endCall = () => {
    window.speechSynthesis.cancel()
    setStatus('ended')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">🎙️ Voicebot</h1>
            <div className={`px-3 py-1 rounded-full text-sm ${
              status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {status === 'active' ? '🟢 Activo' : '⚪ Inactivo'}
            </div>
          </div>

          {status === 'idle' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎙️</div>
              <p className="text-gray-600 mb-2">Asistente Virtual con Voz</p>
              <p className="text-sm text-gray-500 mb-6">Escribe tu pregunta y el asistente responderá por voz</p>
              <button
                onClick={startCall}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg"
              >
                Iniciar Conversación
              </button>
            </div>
          )}

          {status === 'active' && (
            <>
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${
                  isSpeaking ? 'bg-blue-500 animate-pulse' : 'bg-green-500'
                } transition-all`}>
                  <div className="text-white text-4xl">
                    {isSpeaking ? '💬' : '👂'}
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-gray-600">
                  {isSpeaking ? 'Hablando...' : 'Escuchando'}
                </p>
              </div>

              <div className="h-80 overflow-y-auto mb-4 space-y-3 p-4 bg-gray-50 rounded-lg">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-md px-4 py-3 rounded-lg ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-white text-gray-900 border shadow-sm'
                    }`}>
                      <div className="text-xs mb-1 opacity-70">
                        {msg.role === 'user' ? 'Tú' : '🤖 Asistente'}
                      </div>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Escribe tu pregunta aquí..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={isSpeaking}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={isSpeaking || !input.trim()}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                  >
                    Enviar
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                  💡 <strong>Prueba:</strong> "¿Cuánto cuesta?" • "¿Qué horarios tienen?" • "Adiós"
                </div>

                <button
                  onClick={endCall}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
                >
                  Finalizar Llamada
                </button>
              </div>
            </>
          )}

          {status === 'ended' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👋</div>
              <p className="text-gray-600 mb-6">Conversación finalizada</p>
              <button
                onClick={() => {setStatus('idle'); setMessages([]); setInput('')}}
                className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-8 rounded-lg"
              >
                Nueva Conversación
              </button>
            </div>
          )}

          <Link href="/" className="block text-center text-gray-600 hover:text-gray-900 mt-6">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
