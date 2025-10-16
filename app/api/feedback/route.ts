import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  const feedbacks = await prisma.feedback.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(feedbacks)
}

export async function POST(req: Request) {
  try {
    const { text } = await req.json()
    const cleanText = (text ?? '').trim()

    if (!cleanText) {
      return NextResponse.json(
        { error: 'Feedback text is required' },
        { status: 400 }
      )
    }

    const feedback = await prisma.feedback.create({
      data: { text: cleanText },
    })

    return NextResponse.json(feedback, { status: 201 })
  } catch (e) {
    console.error('Feedback API error:', e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
