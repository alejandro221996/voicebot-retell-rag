import { NextRequest, NextResponse } from 'next/server'
import { searchKnowledge } from '@/lib/knowledge'

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json()
    
    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      )
    }
    
    const result = await searchKnowledge(question)
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('Knowledge search error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}