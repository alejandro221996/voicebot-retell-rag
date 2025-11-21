'use client'

import { useEffect, useState } from 'react'

interface RetellClientProps {
  onCallStart?: () => void
  onCallEnd?: () => void
  onError?: (error: string) => void
}

export default function RetellClient({ onCallStart, onCallEnd, onError }: RetellClientProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Simular carga del SDK de Retell
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const startCall = async () => {
    try {
      onCallStart?.()
      
      // Aquí iría la integración real con Retell
      console.log('🎙️ Iniciando llamada con Retell...')
      
      // Simular conexión exitosa
      setTimeout(() => {
        console.log('✅ Llamada conectada')
      }, 2000)
      
    } catch (error) {
      console.error('Error al iniciar llamada:', error)
      onError?.('Error al conectar con el servicio de voz')
    }
  }

  const endCall = () => {
    console.log('📞 Terminando llamada...')
    onCallEnd?.()
  }

  return (
    <div className="retell-client">
      {!isLoaded && (
        <div className="text-center text-gray-500">
          Cargando cliente de voz...
        </div>
      )}
      
      {isLoaded && (
        <div className="space-y-4">
          <button
            onClick={startCall}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            Iniciar Conversación por Voz
          </button>
          
          <button
            onClick={endCall}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            Terminar Llamada
          </button>
        </div>
      )}
    </div>
  )
}