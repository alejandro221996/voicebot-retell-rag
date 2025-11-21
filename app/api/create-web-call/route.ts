import { NextResponse } from 'next/server'

export async function POST() {
  try {
    // Simulación - sin API real de Retell
    const mockResponse = {
      callId: `call_${Date.now()}`,
      accessToken: `mock_token_${Math.random().toString(36).substring(7)}`,
    }

    console.log('🎯 Sesión simulada creada:', mockResponse.callId)

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to create web call' },
      { status: 500 }
    )
  }
}
