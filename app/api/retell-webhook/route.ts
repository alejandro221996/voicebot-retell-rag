import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Log eventos de Retell
    console.log('Retell webhook event:', body.event)
    console.log('Call ID:', body.call?.call_id)
    
    // Aquí puedes manejar diferentes eventos:
    // - call_started
    // - call_ended
    // - call_analyzed
    
    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Error in retell-webhook:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
