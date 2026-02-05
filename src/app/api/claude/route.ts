import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { getSampleAIResponse } from '@/lib/demo-data'

const SYSTEM_PROMPT = `You are a helpful writing assistant for AiFee, a creator donation and product sales platform. You help creators write compelling content for their profiles. Your tone is warm, genuine, and encouraging — like a thoughtful friend who also happens to be a great editor. Keep suggestions concise and authentic.

Based on the context type provided:
- "bio": Write an engaging 2-3 sentence creator bio/about section
- "thank_you": Write a heartfelt 1-2 sentence thank-you message for supporters
- "product_description": Write an appealing 2-4 sentence product description
- General: Provide helpful writing suggestions

Always respond with just the suggested text — no quotation marks, no labels, no preamble.`

export async function POST(request: Request) {
  try {
    const { message, context } = await request.json()
    const apiKey = process.env.ANTHROPIC_API_KEY

    if (!apiKey || apiKey === '' || apiKey.includes('placeholder')) {
      return NextResponse.json({
        response: getSampleAIResponse(message),
        preview: true,
      })
    }

    const client = new Anthropic({ apiKey })
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: context
            ? `Context: ${context}\n\nUser input: ${message}`
            : message,
        },
      ],
    })

    const textContent = response.content.find(
      (block): block is Anthropic.TextBlock => block.type === 'text'
    )

    return NextResponse.json({
      response: textContent?.text || 'Could not generate a suggestion.',
      preview: false,
    })
  } catch (error) {
    console.error('Claude API error:', error)
    return NextResponse.json({
      response: getSampleAIResponse(''),
      preview: true,
    })
  }
}
